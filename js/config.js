/**
 * Villa with a View — Central Site, Pricing & Integration Configuration
 * Longone al Segrino, Lake Como, Italy · CIN: IT013134C2GLITHAA3
 */

const SEASONAL_RATES = Object.freeze({
  low: 420,
  mid: 560,
  high: 740,
  peak: 880,
});

/**
 * Resolve a Date, ISO YYYY-MM-DD string, or timestamp into local { month, day }.
 * Uses UTC components for YYYY-MM-DD strings to avoid timezone day-shift bugs.
 */
function parseCalendarMonthDay(input) {
  if (typeof input === 'string') {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(input.trim());
    if (match) {
      return { month: Number(match[2]), day: Number(match[3]) };
    }
  }
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) {
    const now = new Date();
    return { month: now.getMonth() + 1, day: now.getDate() };
  }
  return { month: d.getMonth() + 1, day: d.getDate() };
}

/**
 * Determine seasonal tier for a given night.
 * - Peak (€880): Jul–Aug & Festive season (Dec 20 – Jan 5)
 * - High (€740): Jun
 * - Mid  (€560): Apr–May & Sep–Oct
 * - Low  (€420): Nov–Mar (outside Dec 20 – Jan 5)
 */
export function getSeasonTier(date) {
  const { month, day } = parseCalendarMonthDay(date);

  if ((month === 12 && day >= 20) || (month === 1 && day <= 5)) {
    return 'peak';
  }
  if (month === 7 || month === 8) {
    return 'peak';
  }
  if (month === 6) {
    return 'high';
  }
  if (month === 4 || month === 5 || month === 9 || month === 10) {
    return 'mid';
  }
  return 'low';
}

export const SITE_CONFIG = Object.freeze({
  property: Object.freeze({
    name: 'Villa With A View, Longone al Segrino',
    location: 'Via Giuseppe Parini 23, 22030 Longone al Segrino CO, Italy',
    cin: 'IT013134C2GLITHAA3',
    maxGuests: 16,
    bedrooms: 5,
    bathrooms: 4,
    airbnbRoomId: '31345194',
    airbnbUrl: 'https://www.airbnb.com/rooms/31345194',
  }),

  contact: Object.freeze({
    host: 'Barbara',
    email: 'villawithaviewlongone@gmail.com',
    phone: '+39 339 182 7089',
    whatsapp: 'https://wa.me/393391827089',
    instagramHandle: '@villa_with_a_view',
    instagramUrl: 'https://www.instagram.com/villa_with_a_view/',
  }),

  google: Object.freeze({
    // Replace with your Google Business Profile Place ID (e.g. "ChIJ...")
    // Find it via https://developers.google.com/maps/documentation/places/web-service/place-id
    placeId: '',
    businessProfileUrl:
      'https://www.google.com/maps/place/Villa+with+a+View+-+Longone+al+Segrino/@45.8134748,9.2511016,782m/data=!3m1!1e3!4m15!1m8!3m7!1s0x4786a180eb386f25:0x1e08bf1e690697ef!2sVilla+with+a+View+-+Longone+al+Segrino!8m2!3d45.8134575!4d9.2512265!10e5!16s%2Fg%2F11rgc0xk4q!3m5!1s0x4786a180eb386f25:0x1e08bf1e690697ef!8m2!3d45.8134575!4d9.2512265!16s%2Fg%2F11rgc0xk4q',
    writeReviewUrl:
      'https://search.google.com/local/writereview?placeid=YOUR_GOOGLE_PLACE_ID',
    reviewsEndpoint: '/api/google-reviews',
  }),

  calendar: Object.freeze({
    icalEndpoint: '/api/airbnb-ical',
    fallbackMinNights: 3,
    checkInTime: '15:00',
    checkOutTime: '10:00',
    // July (7) & August (8): Saturday (6) to Saturday weekly stays only
    summerWeeklyRule: Object.freeze({
      months: Object.freeze([7, 8]),
      changeoverDay: 6,
      minNights: 7,
    }),
  }),

  pricing: Object.freeze({
    currency: 'EUR',
    symbol: '€',
    cleaningFee: 220,
    touristTaxPerGuestNight: 0,
    depositPercent: 30,
    airbnbFeeSavingsPercent: 15,
    seasonalRates: SEASONAL_RATES,
    getNightlyRate(date) {
      return SEASONAL_RATES[getSeasonTier(date)];
    },
  }),

  payments: Object.freeze({
    // Public Stripe publishable key (pk_live_... or pk_test_...) when ready for Stripe.js elements
    stripePublishableKey: '',
    checkoutEndpoint: '/api/create-checkout-session',
    acceptedMethods: Object.freeze([
      'Visa',
      'Mastercard',
      'Apple Pay',
      'Google Pay',
      'SEPA',
    ]),
  }),

  instagram: Object.freeze({
    // Optional Behold.so feed URL (e.g. "https://feeds.behold.so/...") or Instagram Graph proxy JSON URL
    feedEndpoint: '',
  }),
});

export default SITE_CONFIG;
