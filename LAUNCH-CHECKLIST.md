# Villa with a View — 7-Day Launch Checklist

**Property:** Villa with a View · Longone al Segrino, Lake Como, Italy  
**CIN:** `IT013134C2GLITHAA3` · **Airbnb Listing:** `#31345194`  
**Host Contact:** Barbara · `villawithaviewlongone@gmail.com` · `+39 339 182 7089`

---

## Day 1–2 · Villa Photography (`assets/photos/`)

Drop high-resolution JPEG/WebP photos into `assets/photos/` using these **exact filenames** (matching [`js/sections.js`](js/sections.js)). The gallery cards render in **`4:3` landscape** (`aspect-ratio: 4 / 3`); export at **`1600 × 1200 px`** (or `2000 × 1500 px`), `< 450 KB` per image.

| Slot | Exact Filename (`assets/photos/`) | Subject / Room | Aspect Ratio |
| :--- | :--- | :--- | :--- |
| 01 | *(Currently uses Airbnb hero pool photo)* | Heated Infinity Pool Overlooking the Hills | `16:9` / `4:3` |
| 02 | `02-terrace-dining.jpg` | Al Fresco Terrace Dining Table | `4:3` (`1600×1200`) |
| 03 | `03-living-room.jpg` | Living Room & Fireplace Lounge | `4:3` (`1600×1200`) |
| 04 | `04-master-suite.jpg` | Master Bedroom Suite | `4:3` (`1600×1200`) |
| 05 | `05-kitchen.jpg` | Fully Equipped Italian Kitchen | `4:3` (`1600×1200`) |
| 06 | `06-garden-olive-trees.jpg` | Private Garden & Olive Trees | `4:3` (`1600×1200`) |
| 07 | `07-lake-segrino-view.jpg` | View Toward Lake Segrino & Cornizzolo | `4:3` (`1600×1200`) |
| 08 | `08-guest-bedroom.jpg` | Guest Bedroom | `4:3` (`1600×1200`) |
| 09 | `09-pool-sunset.jpg` | Poolside at Golden Hour / Sunset | `4:3` (`1600×1200`) |
| 10 | `10-pergola-breakfast.jpg` | Morning Coffee Under the Pergola | `4:3` (`1600×1200`) |
| 11 | `11-bathroom-spa.jpg` | Primary Bathroom | `4:3` (`1600×1200`) |
| 12 | `12-lake-como-bellagio.jpg` | Bellagio & Lake Como Excursion | `4:3` (`1600×1200`) |

- [ ] Place files `02`–`12` into `assets/photos/` (no spaces or uppercase extensions).
- [ ] Verify every gallery card replaces its architectural SVG placeholder cleanly and opens in the full-screen lightbox.
- [ ] *(Optional)* Update `og:image` in `index.html` to a static local asset before launch.

---

## Day 3 · Two-Way Airbnb iCal Calendar Sync

Connect live Airbnb availability **in both directions** so Airbnb stays block `#book` and confirmed direct stays automatically block Airbnb.

### 3A. Inbound (Airbnb → Villa with a View)
1. Open **Airbnb Host Dashboard → Listing 31345194 → Calendar → Availability → Calendar Sync → Export Calendar**.
2. Copy the private `.ics` link (`https://www.airbnb.com/calendar/ical/31345194.ics?s=...`).
3. Copy `.env.example` to `.env.local` (or set in your hosting dashboard) and set:
   ```bash
   AIRBNB_ICAL_URL="https://www.airbnb.com/calendar/ical/31345194.ics?s=YOUR_SECRET_TOKEN"
   ```
4. Deploy or restart `vercel dev` / `netlify dev` and verify:
   - [ ] `GET /api/airbnb-ical` returns `200 OK` with `{ "source": "airbnb-ical", "blockedDates": [...] }`.
   - [ ] Calendar status pill switches from **Airbnb iCal Sync · Demo Preview** to **Synced with Airbnb · Live**.
   - [ ] Clicking **Refresh** updates the timestamp and preserves blocked dates.
   - [ ] Verify July & August enforce Saturday-to-Saturday 7-night multiples while other months allow a 3-night minimum.

### 3B. Outbound (Villa with a View → Airbnb)
1. Once deployed to your live domain, open **Airbnb Host Dashboard → Listing 31345194 → Calendar → Availability → Calendar Sync → Import Calendar**.
2. Paste your outbound feed URL:
   ```text
   https://your-domain.com/api/direct-bookings-ical
   ```
3. To auto-populate this feed on every paid Stripe Checkout, configure `KV_REST_API_URL` + `KV_REST_API_TOKEN` (Vercel KV / Upstash Redis), or manage manual bookings via `DIRECT_BOOKINGS_JSON`.
4. Verify:
   - [ ] `GET /api/direct-bookings-ical` returns `200 OK` with `Content-Type: text/calendar; charset=utf-8` and a valid `BEGIN:VCALENDAR` payload.

---

## Day 4 · Stripe Direct Payments, Webhooks & Confirmation Page

Enable card, Apple Pay, Google Pay, and SEPA Checkout sessions via [`api/create-checkout-session.js`](api/create-checkout-session.js), webhook fulfillment via [`api/stripe-webhook.js`](api/stripe-webhook.js), and guest confirmation via [`booking-confirmed.html`](booking-confirmed.html).

1. In **Stripe Dashboard → Developers → API Keys**, copy:
   - `STRIPE_SECRET_KEY` (`sk_test_...` for testing, then `sk_live_...` for launch)
   - `STRIPE_PUBLISHABLE_KEY` (`pk_test_...` / `pk_live_...`)
2. In **Stripe Dashboard → Settings → Payment methods**, enable **Cards (Visa/Mastercard)**, **Apple Pay**, **Google Pay**, and **SEPA Direct Debit** (EUR).
3. In **Stripe Dashboard → Developers → Webhooks → Add endpoint**:
   - Endpoint URL: `https://your-domain.com/api/stripe-webhook`
   - Events to listen to: `checkout.session.completed`, `checkout.session.expired`
   - Copy the signing secret (`STRIPE_WEBHOOK_SECRET="whsec_..."`).
4. *(Recommended)* Create a free [Resend](https://resend.com/) API key (`RESEND_API_KEY="re_..."`) and verify your sending domain so `api/stripe-webhook.js` emails both the guest and Barbara (`villawithaviewlongone@gmail.com`) immediately upon payment.
5. Set all environment variables from [`.env.example`](.env.example) on your host (`SITE_URL`, `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`).
6. Run smoke tests & a €1/test-mode checkout verification:
   - [ ] Preview [`booking-confirmed.html`](booking-confirmed.html) directly:
     `/booking-confirmed.html?session_id=cs_test_demo1234&checkin=2026-07-11&checkout=2026-07-18&guests=6&total=6504&mode=deposit&lang=en`
   - [ ] Test Stripe webhook locally with Stripe CLI:
     `stripe listen --forward-to localhost:3000/api/stripe-webhook` and `stripe trigger checkout.session.completed`
   - [ ] Run a test checkout with `sk_test_...` and Stripe test card `4242 4242 4242 4242`, confirm redirect to `/booking-confirmed.html?session_id=...`, and verify structured confirmation logs + Resend email dispatch.
   - [ ] Switch `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, and `STRIPE_WEBHOOK_SECRET` to live keys before public launch.

---

## Day 5 · Google Business Profile & Maps Pin

1. Locate your **Google Place ID** via [Google Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id) (search `Villa with a View, Longone al Segrino`) — e.g. `ChIJJW8464ChhkcR75cGaR6_CB4`.
2. In **Google Cloud Console**, enable **Places API (New)** and create an API key restricted to your server / Places API.
3. Update `js/config.js`:
   - Set `SITE_CONFIG.google.placeId` to your Place ID.
   - Verify `SITE_CONFIG.google.businessProfileUrl` and `writeReviewUrl`.
4. Set environment variables on your host:
   ```bash
   GOOGLE_PLACE_ID="YOUR_PLACE_ID"
   GOOGLE_PLACES_API_KEY="AIza..."
   ```
5. Verify:
   - [ ] `GET /api/google-reviews` returns `200 OK` with live rating, review count, and reviews.
   - [ ] Google Maps pin and **Directions** link open the exact villa location in Longone al Segrino.
   - [ ] **Write a Google Review** link opens the review composer for your listing.

---

## Day 6 · Instagram Feed & Seasonal "What's On"

1. **Live Instagram Grid (`@villa_with_a_view`)**:
   - Create a free JSON feed on [Behold.so](https://behold.so/) connected to `@villa_with_a_view` (or use an Instagram Basic/Graph API proxy returning an array of `{ mediaUrl, permalink, caption }`).
   - Paste the JSON URL into `SITE_CONFIG.instagram.feedEndpoint` in [`js/config.js`](js/config.js).
2. **Seasonal "What's On" Updates**:
   - Review the Spring / Summer / Autumn / Winter local event cards in [`js/sections.js`](js/sections.js) (Festa di San Fermo, Como Jazz, Sagra della Castagna, Mercatini di Natale) and update dates for the upcoming season.
3. **Final Rate Check**:
   - Review `SITE_CONFIG.pricing` in [`js/config.js`](js/config.js) (`low: €420`, `mid: €560`, `high: €740`, `peak: €880`, `cleaningFee: €220`, `touristTaxPerGuestNight: €2`).

---

## Day 7 · Deploy, Custom Domain & Final QA

1. **Deploy**:
   - **Vercel (Recommended — zero-config `api/*.js` Node ESM support):**
     ```bash
     npx vercel --prod
     ```
   - **Netlify:** Map `api/` or use Netlify Functions (`netlify.toml` redirect `/api/*` → `/.netlify/functions/:splat`).
   - **Cloudflare Pages:** Note that `api/*.js` uses Node `(req, res)` syntax; for Cloudflare Pages Functions, adapt handlers to `export async function onRequest(context)` or deploy `api/` on Vercel.
2. **Connect Custom Domain & SSL**:
   - Point DNS (`A` / `CNAME`) to your host and wait for HTTPS certificate issuance.
   - Set `SITE_URL="https://yourdomain.com"` in environment variables.
3. **Final Pre-Launch Verification**:
   - [ ] Test all 4 languages (`EN`, `IT`, `FR`, `DE`) — hero, 3D map, booking calendar, `booking-confirmed.html`, and confirmation modal.
   - [ ] Test mobile booking flow on iOS Safari & Android Chrome (1-month calendar view, guest stepper, Stripe checkout / WhatsApp fallback).
   - [ ] Verify `<title>`, meta description, `CIN IT013134C2GLITHAA3` footer notice, and Lighthouse SEO / Performance / Accessibility scores.
   - [ ] Confirm all environment variables in `.env.example` are configured in production (`vercel env ls`).
