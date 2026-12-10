/**
 * Serverless Endpoint: /api/google-reviews
 * Fetches verified Google Business Profile rating & reviews using Google Places API (New).
 *
 * Environment variables:
 *   GOOGLE_PLACES_API_KEY — Google Cloud API key with "Places API (New)" enabled
 *   GOOGLE_PLACE_ID       — Google Place ID for Villa with a View
 *
 * Compatible with Vercel Serverless Functions & Netlify Node Functions (req, res).
 */

const ALLOWED_LANGS = new Set(['en', 'it', 'fr', 'de']);

function normalizeReviews(rawReviews) {
  if (!Array.isArray(rawReviews)) return [];

  return rawReviews.map((item) => {
    const author = item?.authorAttribution?.displayName || 'Guest';
    const relativeTime = item?.relativePublishTimeDescription || '';
    return {
      source: 'Google',
      author,
      author_name: author,
      authorName: author,
      authorPhotoUrl: item?.authorAttribution?.photoUri || '',
      authorUrl: item?.authorAttribution?.uri || '',
      rating: typeof item?.rating === 'number' ? item.rating : 5,
      text: item?.text?.text || item?.originalText?.text || '',
      language: item?.text?.languageCode || item?.originalText?.languageCode || '',
      date: relativeTime,
      relative_time_description: relativeTime,
      relativeTime,
      publishedAt: item?.publishTime || '',
    };
  });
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

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({
      configured: false,
      message: 'Google Places API credentials not configured yet',
    });
  }

  const requestedLang =
    typeof req.query?.lang === 'string'
      ? req.query.lang.trim().toLowerCase()
      : '';
  const langParam = ALLOWED_LANGS.has(requestedLang)
    ? `?languageCode=${encodeURIComponent(requestedLang)}`
    : '';

  const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}${langParam}`;

  try {
    const upstream = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri',
      },
      signal: AbortSignal.timeout(10000),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return res.status(502).json({
        error: data?.error?.message || 'Google Places API request failed',
        status: upstream.status,
      });
    }

    // Cache at the edge for 6 hours (21600s) and allow stale-while-revalidate for 12 hours
    res.setHeader(
      'Cache-Control',
      's-maxage=21600, stale-while-revalidate=43200',
    );
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    return res.status(200).json({
      source: 'google-places',
      syncedAt: new Date().toISOString(),
      placeId,
      rating: typeof data.rating === 'number' ? data.rating : null,
      reviewCount:
        typeof data.userRatingCount === 'number' ? data.userRatingCount : 0,
      googleMapsUri:
        data.googleMapsUri ||
        `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(placeId)}`,
      reviews: normalizeReviews(data.reviews),
    });
  } catch (err) {
    return res.status(502).json({
      error: 'Unable to fetch Google Places reviews',
      detail: err?.message || 'Unknown upstream error',
    });
  }
}
