/**
 * Serverless Endpoint: /api/airbnb-ical
 * Fetches the Airbnb iCalendar (.ics) export feed and normalizes booked nights
 * into a sorted array of YYYY-MM-DD strings.
 *
 * Environment variables:
 *   AIRBNB_ICAL_URL — Private iCal export URL from Airbnb Host Calendar -> Availability -> Export Calendar
 *
 * Compatible with Vercel Serverless Functions & Netlify Node Functions (req, res).
 */

/**
 * Parse an iCalendar DTSTART/DTEND value into a UTC midnight Date.
 * Supports YYYYMMDD, YYYYMMDDTHHMMSS, and YYYYMMDDTHHMMSSZ.
 */
function parseICalDate(rawValue) {
  if (!rawValue) return null;
  const cleaned = rawValue.trim();
  const match = /^(\d{4})(\d{2})(\d{2})/.exec(cleaned);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  return new Date(Date.UTC(year, month, day));
}

function formatUTCDate(date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Extract all blocked night dates (YYYY-MM-DD) from an .ics string.
 * Per RFC 5545, DTEND on all-day VALUE=DATE events is exclusive (checkout morning).
 */
export function parseICS(icsText) {
  if (!icsText || typeof icsText !== 'string') return [];

  // Unfold RFC 5545 folded lines (CRLF/LF followed by single space or tab)
  const unfolded = icsText.replace(/\r?\n[ \t]/g, '');
  const lines = unfolded.split(/\r?\n/);

  const blocked = new Set();
  let inEvent = false;
  let dtStart = null;
  let dtEnd = null;
  let status = '';

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === 'BEGIN:VEVENT') {
      inEvent = true;
      dtStart = null;
      dtEnd = null;
      status = '';
      continue;
    }

    if (trimmed === 'END:VEVENT') {
      if (inEvent && dtStart && status !== 'CANCELLED') {
        const startMs = dtStart.getTime();
        // If DTEND is absent or <= DTSTART, block the single start date
        const endMs =
          dtEnd && dtEnd.getTime() > startMs
            ? dtEnd.getTime()
            : startMs + 86400000;

        // Guard against malformed multi-year spans (> 366 days per event)
        const maxMs = startMs + 366 * 86400000;
        const cappedEndMs = Math.min(endMs, maxMs);

        for (let ms = startMs; ms < cappedEndMs; ms += 86400000) {
          blocked.add(formatUTCDate(new Date(ms)));
        }
      }
      inEvent = false;
      continue;
    }

    if (!inEvent) continue;

    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;

    const propPart = trimmed.slice(0, colonIdx).toUpperCase();
    const valPart = trimmed.slice(colonIdx + 1);
    const propName = propPart.split(';')[0];

    if (propName === 'DTSTART') {
      dtStart = parseICalDate(valPart);
    } else if (propName === 'DTEND') {
      dtEnd = parseICalDate(valPart);
    } else if (propName === 'STATUS') {
      status = valPart.trim().toUpperCase();
    }
  }

  return Array.from(blocked).sort();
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

  const icalUrl = process.env.AIRBNB_ICAL_URL;
  if (!icalUrl) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({
      configured: false,
      source: 'unconfigured',
      message: 'AIRBNB_ICAL_URL is not configured yet',
    });
  }

  try {
    const upstream = await fetch(icalUrl, {
      headers: {
        Accept: 'text/calendar, text/plain;q=0.9, */*;q=0.8',
        'User-Agent': 'VillaWithAView-CalendarSync/1.0',
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!upstream.ok) {
      return res.status(502).json({
        error: 'Failed to fetch Airbnb iCal feed',
        status: upstream.status,
      });
    }

    const icsText = await upstream.text();
    if (!icsText.includes('BEGIN:VCALENDAR')) {
      return res.status(502).json({
        error: 'Upstream response is not a valid iCalendar feed',
      });
    }

    const blockedDates = parseICS(icsText);

    // Cache at the edge for 15 minutes; serve stale up to 1 hour while revalidating
    res.setHeader(
      'Cache-Control',
      's-maxage=900, stale-while-revalidate=3600',
    );
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    return res.status(200).json({
      source: 'airbnb-ical',
      syncedAt: new Date().toISOString(),
      blockedDates,
    });
  } catch (err) {
    return res.status(502).json({
      error: 'Unable to sync Airbnb calendar',
      detail: err?.message || 'Unknown upstream error',
    });
  }
}
