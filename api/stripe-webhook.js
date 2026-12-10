/**
 * Serverless Endpoint: /api/stripe-webhook
 * Verifies Stripe webhook signatures (HMAC-SHA256, timing-safe, zero SDKs),
 * processes completed & expired Checkout sessions, triggers Resend confirmation
 * emails to the guest and Barbara, and provides a KV hook for two-way iCal sync.
 *
 * Environment variables:
 *   STRIPE_WEBHOOK_SECRET — Signing secret from Stripe Dashboard -> Webhooks (whsec_...)
 *   RESEND_API_KEY        — Optional: Resend API key (re_...) for guest & host emails
 *   RESEND_FROM_EMAIL     — Optional: verified sender (default: bookings@villawithaview.it)
 *   KV_REST_API_URL       — Optional: Vercel KV / Upstash REST URL for two-way iCal sync
 *   KV_REST_API_TOKEN     — Optional: Vercel KV / Upstash REST Bearer token
 */

import crypto from 'node:crypto';

const HOST_EMAIL = 'villawithaviewlongone@gmail.com';
const PROPERTY_NAME = 'Villa with a View';
const PROPERTY_CIN = 'IT013134C2GLITHAA3';
const DEFAULT_TOLERANCE_SECONDS = 300;

// Disable automatic body parsing on Vercel so the raw request payload is preserved
// intact for Stripe's HMAC-SHA256 signature verification.
export const config = {
  api: {
    bodyParser: false,
  },
};

async function readRawBody(req) {
  if (Buffer.isBuffer(req.rawBody)) return req.rawBody.toString('utf8');
  if (typeof req.rawBody === 'string') return req.rawBody;
  if (Buffer.isBuffer(req.body)) return req.body.toString('utf8');
  if (typeof req.body === 'string') return req.body;

  if (typeof req[Symbol.asyncIterator] === 'function') {
    const chunks = [];
    for await (const chunk of req) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    return Buffer.concat(chunks).toString('utf8');
  }

  if (req.body && typeof req.body === 'object') {
    return JSON.stringify(req.body);
  }
  return '';
}

/**
 * Verify Stripe-Signature header (`t=<unix>,v1=<hmac_hex>`) using timing-safe comparison.
 */
export function verifyStripeSignature(
  rawPayload,
  signatureHeader,
  webhookSecret,
  toleranceSeconds = DEFAULT_TOLERANCE_SECONDS,
) {
  if (!rawPayload || !signatureHeader || !webhookSecret) {
    return { valid: false, reason: 'Missing payload, signature header, or secret' };
  }

  const parts = String(signatureHeader)
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

  let timestamp = '';
  const v1Signatures = [];

  for (const part of parts) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const key = part.slice(0, eqIdx);
    const val = part.slice(eqIdx + 1);
    if (key === 't') timestamp = val;
    if (key === 'v1') v1Signatures.push(val);
  }

  const timestampNum = Number(timestamp);
  if (!Number.isFinite(timestampNum) || v1Signatures.length === 0) {
    return { valid: false, reason: 'Malformed stripe-signature header' };
  }

  const ageSeconds = Math.abs(Math.floor(Date.now() / 1000) - timestampNum);
  if (ageSeconds > toleranceSeconds) {
    return { valid: false, reason: 'Webhook timestamp outside tolerance window' };
  }

  const signedPayload = `${timestamp}.${rawPayload}`;
  const expectedHex = crypto
    .createHmac('sha256', webhookSecret)
    .update(signedPayload, 'utf8')
    .digest('hex');
  const expectedBuf = Buffer.from(expectedHex, 'hex');

  const matched = v1Signatures.some((sig) => {
    if (!/^[0-9a-fA-F]+$/.test(sig)) return false;
    const candidateBuf = Buffer.from(sig, 'hex');
    if (candidateBuf.length !== expectedBuf.length) return false;
    return crypto.timingSafeEqual(expectedBuf, candidateBuf);
  });

  return matched
    ? { valid: true }
    : { valid: false, reason: 'Signature mismatch' };
}

/**
 * Extract normalized booking details from a Stripe Checkout Session object.
 */
function extractBookingDetails(session) {
  const meta = session?.metadata || {};
  const guestEmail =
    session?.customer_details?.email || session?.customer_email || '';
  const guestName =
    meta.guestName || session?.customer_details?.name || 'Guest';

  return {
    id: session?.id || '',
    confirmationCode: `VWV-${String(session?.id || '')
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(-8)
      .toUpperCase()}`,
    checkIn: meta.checkIn || '',
    checkOut: meta.checkOut || '',
    nights: Number(meta.nights || 0),
    guests: Number(meta.guests || 0),
    paymentMode: meta.paymentMode || 'deposit',
    totalEur: Number(meta.totalEur || 0),
    amountPaidEur:
      typeof session?.amount_total === 'number'
        ? Math.round(session.amount_total / 100)
        : Number(meta.amountDueEur || 0),
    remainingEur: Number(meta.remainingEur || 0),
    guestName,
    guestEmail,
    guestPhone: meta.guestPhone || session?.customer_details?.phone || '',
    guestNotes: meta.guestNotes || '',
    paymentStatus: session?.payment_status || '',
    confirmedAt: new Date().toISOString(),
    status: 'CONFIRMED',
  };
}

/**
 * Optional KV persistence hook so /api/direct-bookings-ical can automatically
 * export newly confirmed direct bookings back to Airbnb (two-way calendar sync).
 */
export async function recordDirectBookingHook(booking) {
  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;
  if (!kvUrl || !kvToken) {
    console.info('[stripe-webhook] KV_REST_API_URL not set; skipping automatic iCal KV write', {
      confirmationCode: booking.confirmationCode,
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
    });
    return { persisted: false, reason: 'kv-unconfigured' };
  }

  try {
    const key = 'villa:direct_bookings';
    const getResp = await fetch(`${kvUrl.replace(/\/+$/, '')}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${kvToken}` },
      signal: AbortSignal.timeout(5000),
    });
    const getData = getResp.ok ? await getResp.json() : {};
    const existing = Array.isArray(getData?.result)
      ? getData.result
      : typeof getData?.result === 'string'
        ? JSON.parse(getData.result)
        : [];

    const deduped = existing.filter((item) => item?.id !== booking.id);
    deduped.push({
      id: booking.id,
      confirmationCode: booking.confirmationCode,
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      guestName: booking.guestName,
      guests: booking.guests,
      status: 'CONFIRMED',
      confirmedAt: booking.confirmedAt,
    });

    await fetch(`${kvUrl.replace(/\/+$/, '')}/set/${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kvToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(JSON.stringify(deduped)),
      signal: AbortSignal.timeout(5000),
    });
    return { persisted: true };
  } catch (err) {
    console.error('[stripe-webhook] KV write failed:', err?.message || err);
    return { persisted: false, reason: err?.message || 'kv-error' };
  }
}

/**
 * Send confirmation emails via Resend to both the guest and Barbara.
 * Gracefully skips with a clear log if RESEND_API_KEY is not configured.
 */
export async function sendConfirmationEmails(booking) {
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    console.info('[stripe-webhook] RESEND_API_KEY not configured; skipping email dispatch', {
      confirmationCode: booking.confirmationCode,
      guestEmail: booking.guestEmail,
      hostEmail: HOST_EMAIL,
    });
    return { sent: false, reason: 'resend-unconfigured' };
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || 'Villa with a View <bookings@villawithaview.it>';

  const emails = [
    {
      to: [HOST_EMAIL],
      subject: `New Direct Booking ${booking.confirmationCode}: ${booking.checkIn} to ${booking.checkOut}`,
      text: [
        `New confirmed direct booking for ${PROPERTY_NAME} (CIN ${PROPERTY_CIN}).`,
        '',
        `Confirmation: ${booking.confirmationCode}`,
        `Dates: ${booking.checkIn} -> ${booking.checkOut} (${booking.nights} nights)`,
        `Guests: ${booking.guests}`,
        `Paid now: €${booking.amountPaidEur} (${booking.paymentMode})`,
        `Total stay: €${booking.totalEur}${booking.remainingEur > 0 ? ` | Remaining balance: €${booking.remainingEur}` : ''}`,
        '',
        `Guest: ${booking.guestName}`,
        `Email: ${booking.guestEmail || 'N/A'}`,
        `Phone/WhatsApp: ${booking.guestPhone || 'N/A'}`,
        `Notes: ${booking.guestNotes || 'None'}`,
        '',
        'ACTION REQUIRED: Please confirm these dates are blocked on your Airbnb Host Calendar (or verify two-way sync via /api/direct-bookings-ical).',
      ].join('\n'),
    },
  ];

  if (booking.guestEmail) {
    emails.push({
      to: [booking.guestEmail],
      reply_to: HOST_EMAIL,
      subject: `Booking Confirmed (${booking.confirmationCode}) — ${PROPERTY_NAME}, Lake Como`,
      text: [
        `Dear ${booking.guestName},`,
        '',
        `Thank you for reserving ${PROPERTY_NAME} in Longone al Segrino, Lake Como (CIN ${PROPERTY_CIN}).`,
        '',
        `Confirmation Reference: ${booking.confirmationCode}`,
        `Check-in: ${booking.checkIn} (from 15:00)`,
        `Check-out: ${booking.checkOut} (by 10:00)`,
        `Guests: ${booking.guests}`,
        `Amount paid: €${booking.amountPaidEur} (Total stay: €${booking.totalEur})`,
        booking.remainingEur > 0
          ? `Remaining balance due 14 days before arrival: €${booking.remainingEur}`
          : '',
        '',
        'Before arrival:',
        '- Italian Alloggiati Web registration: Barbara will request passport/ID details for each guest prior to arrival.',
        '- Arrival coordination & concierge: WhatsApp +39 339 182 7089 or reply to this email.',
        '',
        'Warm regards,',
        'Barbara — Villa with a View',
      ]
        .filter(Boolean)
        .join('\n'),
    });
  }

  const results = await Promise.all(
    emails.map((payload) =>
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ from: fromEmail, ...payload }),
        signal: AbortSignal.timeout(8000),
      }),
    ),
  );

  return {
    sent: results.every((r) => r.ok),
    statuses: results.map((r) => r.status),
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return res.status(503).json({
      configured: false,
      message: 'STRIPE_WEBHOOK_SECRET is not configured yet',
    });
  }

  const rawBody = await readRawBody(req);
  const sigHeader = req.headers?.['stripe-signature'];
  const verification = verifyStripeSignature(rawBody, sigHeader, webhookSecret);

  if (!verification.valid) {
    return res.status(400).json({
      error: 'Invalid Stripe webhook signature',
      detail: verification.reason,
    });
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return res.status(400).json({ error: 'Invalid JSON webhook payload' });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data?.object || {};
    const booking = extractBookingDetails(session);

    console.info('[stripe-webhook] BOOKING_CONFIRMED', JSON.stringify(booking));

    await recordDirectBookingHook(booking);
    const emailResult = await sendConfirmationEmails(booking);

    return res.status(200).json({
      received: true,
      eventType: event.type,
      confirmationCode: booking.confirmationCode,
      emailResult,
    });
  }

  if (event.type === 'checkout.session.expired') {
    const session = event.data?.object || {};
    console.info(
      '[stripe-webhook] CHECKOUT_EXPIRED',
      JSON.stringify({
        sessionId: session.id,
        checkIn: session?.metadata?.checkIn || '',
        checkOut: session?.metadata?.checkOut || '',
        guestEmail: session?.customer_email || '',
      }),
    );

    return res.status(200).json({
      received: true,
      eventType: event.type,
      sessionId: session.id,
    });
  }

  return res.status(200).json({
    received: true,
    ignored: event.type,
  });
}
