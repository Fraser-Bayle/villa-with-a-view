/**
 * Serverless Endpoint: /api/create-checkout-session
 * Validates direct-booking requests, computes authoritative EUR pricing server-side
 * matching SITE_CONFIG.pricing, and creates a Stripe Checkout Session via REST API.
 *
 * Environment variables:
 *   STRIPE_SECRET_KEY — Stripe secret key (sk_test_... or sk_live_...)
 *   AIRBNB_ICAL_URL   — Optional: if set, server checks for overlapping Airbnb blocks
 *   SITE_URL          — Optional canonical origin (e.g. https://villawithaview.it)
 *
 * Compatible with Vercel Serverless Functions & Netlify Node Functions (req, res).
 */

import { parseICS } from './airbnb-ical.js';

const PRICING = Object.freeze({
  currency: 'eur',
  cleaningFee: 220,
  touristTaxPerGuestNight: 0,
  depositPercent: 30,
  minNights: 3,
  maxNights: 90,
  maxGuests: 16,
  seasonalRates: Object.freeze({
    low: 420,
    mid: 560,
    high: 740,
    peak: 880,
  }),
});

const SUMMER_WEEKLY_RULE = Object.freeze({
  months: Object.freeze([7, 8]),
  changeoverDay: 6, // Saturday (0=Sun..6=Sat)
  minNights: 7,
});

const PROPERTY_CIN = 'IT013134C2GLITHAA3';

function stayTouchesSummer(checkInDate, checkOutDate) {
  for (
    let ms = checkInDate.getTime();
    ms < checkOutDate.getTime();
    ms += 86400000
  ) {
    const month = new Date(ms).getUTCMonth() + 1;
    if (SUMMER_WEEKLY_RULE.months.includes(month)) {
      return true;
    }
  }
  return false;
}

function parseIsoDateUTC(iso) {
  if (typeof iso !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

function formatUTCDate(date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getNightlyRateUTC(date) {
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();

  if ((month === 12 && day >= 20) || (month === 1 && day <= 5)) {
    return PRICING.seasonalRates.peak;
  }
  if (month === 7 || month === 8) {
    return PRICING.seasonalRates.peak;
  }
  if (month === 6) {
    return PRICING.seasonalRates.high;
  }
  if (month === 4 || month === 5 || month === 9 || month === 10) {
    return PRICING.seasonalRates.mid;
  }
  return PRICING.seasonalRates.low;
}

function calculateStayPricing(checkInDate, checkOutDate, guests, paymentMode) {
  const nightsList = [];
  let accommodationTotal = 0;

  for (
    let ms = checkInDate.getTime();
    ms < checkOutDate.getTime();
    ms += 86400000
  ) {
    const nightDate = new Date(ms);
    nightsList.push(formatUTCDate(nightDate));
    accommodationTotal += getNightlyRateUTC(nightDate);
  }

  const nights = nightsList.length;
  const cleaningFee = PRICING.cleaningFee;
  const touristTax = PRICING.touristTaxPerGuestNight * guests * nights;
  const totalEur = accommodationTotal + cleaningFee + touristTax;
  const isDeposit = paymentMode === 'deposit';
  const amountDueEur = isDeposit
    ? Math.round((totalEur * PRICING.depositPercent) / 100)
    : totalEur;
  const remainingEur = totalEur - amountDueEur;

  return {
    nights,
    nightsList,
    accommodationTotal,
    cleaningFee,
    touristTax,
    totalEur,
    amountDueEur,
    remainingEur,
    amountDueCents: Math.round(amountDueEur * 100),
  };
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body);
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function resolveOrigin(req, clientOriginUrl) {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/+$/, '');
  }
  for (const candidate of [clientOriginUrl, req.headers?.origin]) {
    if (typeof candidate === 'string') {
      try {
        const parsed = new URL(candidate);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
          return parsed.origin;
        }
      } catch {
        // Ignore malformed candidate origin
      }
    }
  }
  const host = req.headers?.['x-forwarded-host'] || req.headers?.host;
  const proto = req.headers?.['x-forwarded-proto'] || 'https';
  if (host) {
    return `${proto}://${host}`;
  }
  return 'http://localhost:3000';
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecretKey) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({
      configured: false,
      message: 'Stripe not configured yet',
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return res.status(400).json({ error: 'Invalid JSON request body' });
  }

  const {
    checkIn,
    checkOut,
    guests: rawGuests,
    paymentMode = 'deposit',
    guest = {},
    locale = 'en',
    originUrl,
  } = body || {};

  const safeLocale = new Set(['en', 'it', 'fr', 'de']).has(locale) ? locale : 'en';

  const checkInDate = parseIsoDateUTC(checkIn);
  const checkOutDate = parseIsoDateUTC(checkOut);
  if (!checkInDate || !checkOutDate) {
    return res.status(400).json({
      error: 'Valid checkIn and checkOut dates in YYYY-MM-DD format are required.',
    });
  }

  const todayNow = new Date();
  const todayUTC = new Date(
    Date.UTC(todayNow.getUTCFullYear(), todayNow.getUTCMonth(), todayNow.getUTCDate()),
  );
  if (checkInDate < todayUTC) {
    return res.status(400).json({ error: 'Check-in date cannot be in the past.' });
  }

  const nights = Math.round((checkOutDate - checkInDate) / 86400000);
  if (nights <= 0) {
    return res.status(400).json({
      error: 'Check-out date must be after check-in date.',
    });
  }
  if (stayTouchesSummer(checkInDate, checkOutDate)) {
    const { changeoverDay, minNights } = SUMMER_WEEKLY_RULE;
    if (
      checkInDate.getUTCDay() !== changeoverDay ||
      checkOutDate.getUTCDay() !== changeoverDay ||
      nights < minNights ||
      nights % minNights !== 0
    ) {
      return res.status(400).json({
        error:
          'During July and August, bookings must be Saturday-to-Saturday in 7-night multiples (7, 14, 21… nights).',
      });
    }
  } else if (nights < PRICING.minNights) {
    return res.status(400).json({
      error: `Minimum stay is ${PRICING.minNights} nights.`,
    });
  }
  if (nights > PRICING.maxNights) {
    return res.status(400).json({
      error: `Maximum direct online stay is ${PRICING.maxNights} nights. Contact Barbara for longer stays.`,
    });
  }

  const guests = Number(rawGuests);
  if (!Number.isInteger(guests) || guests < 1 || guests > PRICING.maxGuests) {
    return res.status(400).json({
      error: `Guest count must be an integer between 1 and ${PRICING.maxGuests}.`,
    });
  }

  if (paymentMode !== 'deposit' && paymentMode !== 'full') {
    return res.status(400).json({
      error: 'paymentMode must be either "deposit" or "full".',
    });
  }

  const pricing = calculateStayPricing(checkInDate, checkOutDate, guests, paymentMode);

  // If AIRBNB_ICAL_URL is configured, verify no selected night is already booked
  if (process.env.AIRBNB_ICAL_URL) {
    try {
      const icalResp = await fetch(process.env.AIRBNB_ICAL_URL, {
        headers: { 'User-Agent': 'VillaWithAView-CalendarSync/1.0' },
        signal: AbortSignal.timeout(7000),
      });
      if (icalResp.ok) {
        const icsText = await icalResp.text();
        const blockedSet = new Set(parseICS(icsText));
        const conflict = pricing.nightsList.find((d) => blockedSet.has(d));
        if (conflict) {
          return res.status(409).json({
            error: `Selected dates conflict with an existing reservation (${conflict}). Please refresh availability.`,
          });
        }
      }
    } catch {
      // Do not fail checkout if Airbnb iCal feed experiences a transient timeout
    }
  }

  const origin = resolveOrigin(req, originUrl);
  const confirmParams = new URLSearchParams({
    checkin: checkIn,
    checkout: checkOut,
    guests: String(guests),
    total: String(pricing.totalEur),
    mode: paymentMode,
    lang: safeLocale,
  });
  const successUrl = `${origin}/booking-confirmed.html?session_id={CHECKOUT_SESSION_ID}&${confirmParams.toString()}`;
  const cancelUrl = `${origin}/?booking=cancelled#book`;

  const isDeposit = paymentMode === 'deposit';
  const productTitle = isDeposit
    ? `Villa with a View — 30% Booking Deposit (${checkIn} to ${checkOut})`
    : `Villa with a View — Full Stay (${checkIn} to ${checkOut})`;

  const descriptionParts = [
    `${pricing.nights} nights`,
    `${guests} ${guests === 1 ? 'guest' : 'guests'}`,
    `Accommodation €${pricing.accommodationTotal}`,
    `Cleaning €${pricing.cleaningFee}`,
  ];
  if (pricing.touristTax > 0) {
    descriptionParts.push(`Tourist tax €${pricing.touristTax}`);
  }
  descriptionParts.push(`Total stay €${pricing.totalEur}`);
  if (isDeposit) {
    descriptionParts.push(`Remaining balance €${pricing.remainingEur} due prior to arrival`);
  }

  // Omitting payment_method_types allows Stripe Checkout to offer all methods
  // enabled in the Stripe Dashboard (Visa, Mastercard, Apple Pay, Google Pay, SEPA).
  const params = new URLSearchParams();
  params.set('mode', 'payment');
  params.set('success_url', successUrl);
  params.set('cancel_url', cancelUrl);
  params.set('line_items[0][price_data][currency]', PRICING.currency);
  params.set('line_items[0][price_data][unit_amount]', String(pricing.amountDueCents));
  params.set('line_items[0][price_data][product_data][name]', productTitle);
  params.set(
    'line_items[0][price_data][product_data][description]',
    descriptionParts.join(' · '),
  );
  params.set('line_items[0][quantity]', '1');

  if (guest?.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(guest.email).trim())) {
    params.set('customer_email', String(guest.email).trim());
  }

  const metadata = {
    property: 'Villa with a View',
    cin: PROPERTY_CIN,
    checkIn,
    checkOut,
    nights: String(pricing.nights),
    guests: String(guests),
    paymentMode,
    totalEur: String(pricing.totalEur),
    amountDueEur: String(pricing.amountDueEur),
    remainingEur: String(pricing.remainingEur),
    guestName: String(guest?.name || '').slice(0, 200),
    guestPhone: String(guest?.phone || '').slice(0, 80),
    guestNotes: String(guest?.notes || '').slice(0, 450),
  };

  for (const [key, value] of Object.entries(metadata)) {
    params.set(`metadata[${key}]`, value);
  }

  try {
    const stripeResp = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
      signal: AbortSignal.timeout(12000),
    });

    const stripeData = await stripeResp.json();
    if (!stripeResp.ok) {
      return res.status(502).json({
        error: stripeData?.error?.message || 'Stripe Checkout session creation failed',
      });
    }

    return res.status(200).json({
      sessionId: stripeData.id,
      url: stripeData.url,
      pricing,
    });
  } catch (err) {
    return res.status(502).json({
      error: 'Unable to reach Stripe Checkout API',
      detail: err?.message || 'Unknown error',
    });
  }
}
