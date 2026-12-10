/**
 * Serverless Endpoint: /api/direct-bookings-ical
 * Exports confirmed direct bookings as an RFC 5545 iCalendar (.ics) feed
 * so Airbnb Host Calendar ("Import Calendar") can block direct bookings
 * automatically (two-way calendar sync).
 *
 * Data sources (checked in order, merged & deduplicated):
 *   1. Vercel KV / Upstash Redis REST store (KV_REST_API_URL + KV_REST_API_TOKEN),
 *      automatically populated by /api/stripe-webhook on checkout.session.completed.
 *   2. Optional static/manual JSON array in process.env.DIRECT_BOOKINGS_JSON:
 *      e.g. [{"id":"vwv-1","checkIn":"2026-07-11","checkOut":"2026-07-18","guestName":"Rossi","guests":6}]
 */

function toICalDate(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || '').trim());
  if (!match) return '';
  return `${match[1]}${match[2]}${match[3]}`;
}

function toICalTimestamp(isoOrDate) {
  const d = isoOrDate ? new Date(isoOrDate) : new Date();
  const safe = Number.isNaN(d.getTime()) ? new Date() : d;
  const pad = (n) => String(n).padStart(2, '0');
  return (
    `${safe.getUTCFullYear()}${pad(safe.getUTCMonth() + 1)}${pad(safe.getUTCDate())}` +
    `T${pad(safe.getUTCHours())}${pad(safe.getUTCMinutes())}${pad(safe.getUTCSeconds())}Z`
  );
}

function escapeICalText(text) {
  return String(text ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

/**
 * Fold RFC 5545 lines exceeding 75 octets using CRLF + single space.
 */
function foldLine(line) {
  if (line.length <= 75) return line;
  const chunks = [];
  let offset = 0;
  chunks.push(line.slice(0, 75));
  offset = 75;
  while (offset < line.length) {
    chunks.push(` ${line.slice(offset, offset + 74)}`);
    offset += 74;
  }
  return chunks.join('\r\n');
}

/**
 * Load confirmed direct bookings from KV store hook and/or DIRECT_BOOKINGS_JSON.
 */
async function loadDirectBookings() {
  const records = [];

  // 1. Optional Vercel KV / Upstash REST store written by /api/stripe-webhook
  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;
  if (kvUrl && kvToken) {
    try {
      const resp = await fetch(
        `${kvUrl.replace(/\/+$/, '')}/get/${encodeURIComponent('villa:direct_bookings')}`,
        {
          headers: { Authorization: `Bearer ${kvToken}` },
          signal: AbortSignal.timeout(5000),
        },
      );
      if (resp.ok) {
        const data = await resp.json();
        const parsed = Array.isArray(data?.result)
          ? data.result
          : typeof data?.result === 'string'
            ? JSON.parse(data.result)
            : [];
        if (Array.isArray(parsed)) records.push(...parsed);
      }
    } catch (err) {
      console.warn('[direct-bookings-ical] KV read error:', err?.message || err);
    }
  }

  // 2. Optional JSON env var (handy for manual bookings or platforms without KV)
  if (process.env.DIRECT_BOOKINGS_JSON) {
    try {
      const envList = JSON.parse(process.env.DIRECT_BOOKINGS_JSON);
      if (Array.isArray(envList)) records.push(...envList);
    } catch (err) {
      console.warn('[direct-bookings-ical] Invalid DIRECT_BOOKINGS_JSON:', err?.message || err);
    }
  }

  const seen = new Set();
  return records.filter((item) => {
    if (!item || typeof item !== 'object') return false;
    if (String(item.status || '').toUpperCase() === 'CANCELLED') return false;
    const start = toICalDate(item.checkIn);
    const end = toICalDate(item.checkOut);
    if (!start || !end || end <= start) return false;
    const key = item.id || `${start}-${end}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Build an RFC 5545 VCALENDAR string from normalized direct booking objects.
 */
export function buildICS(bookings = []) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Villa with a View//Direct Bookings//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Villa with a View — Direct Bookings',
    'X-WR-TIMEZONE:Europe/Rome',
  ];

  for (const booking of bookings) {
    const dtStart = toICalDate(booking.checkIn);
    const dtEnd = toICalDate(booking.checkOut);
    if (!dtStart || !dtEnd || dtEnd <= dtStart) continue;

    const uidBase = String(booking.id || `${dtStart}-${dtEnd}`).replace(/[^a-zA-Z0-9._-]/g, '');
    const summaryLabel = booking.guestName
      ? `Reserved Direct — ${booking.guestName}`
      : 'Reserved — Direct Booking';
    const descParts = ['Villa with a View Direct Reservation'];
    if (booking.confirmationCode) descParts.push(`Ref: ${booking.confirmationCode}`);
    if (booking.guests) descParts.push(`Guests: ${booking.guests}`);

    lines.push(
      'BEGIN:VEVENT',
      foldLine(`UID:${uidBase}@villawithaview.it`),
      `DTSTAMP:${toICalTimestamp(booking.confirmedAt)}`,
      `DTSTART;VALUE=DATE:${dtStart}`,
      `DTEND;VALUE=DATE:${dtEnd}`,
      foldLine(`SUMMARY:${escapeICalText(summaryLabel)}`),
      foldLine(`DESCRIPTION:${escapeICalText(descParts.join(' | '))}`),
      'STATUS:CONFIRMED',
      'TRANSP:OPAQUE',
      'END:VEVENT',
    );
  }

  lines.push('END:VCALENDAR', '');
  return lines.join('\r\n');
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(204).end();
  }

  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const bookings = await loadDirectBookings();
  const icsBody = buildICS(bookings);

  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader(
    'Content-Disposition',
    'inline; filename="villa-with-a-view-direct.ics"',
  );
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=900');

  if (typeof res.send === 'function') {
    return res.status(200).send(icsBody);
  }
  res.statusCode = 200;
  return res.end(icsBody);
}
