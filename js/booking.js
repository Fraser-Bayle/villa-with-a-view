/**
 * Villa with a View — Direct Booking, Airbnb iCal Sync & Checkout Engine
 * ES Module exporting parseICS() and initBookingSystem({ rootEl, getLocale })
 */

import { SITE_CONFIG } from './config.js';

const SUPPORTED_LOCALES = new Set(['en', 'it', 'fr', 'de']);

const COPY = {
  en: {
    syncLive: 'Synced with Airbnb · Live',
    syncDemo: 'Airbnb iCal Sync · Demo Preview',
    syncLoading: 'Syncing Airbnb calendar…',
    refresh: 'Refresh',
    lastSynced: 'Updated',
    demoNote: 'Live Airbnb iCal sync activates once AIRBNB_ICAL_URL is connected.',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    clearDates: 'Clear dates',
    minNightsBadge: (n) => `Min. ${n} nights`,
    summerRulePill: (n) => `Jul–Aug: Saturday to Saturday · Other months: ${n}-night minimum`,
    summerChangeoverTooltip: 'July & August: Saturday changeover only',
    summerCheckInError:
      'July & August stays run Saturday to Saturday (7-night multiples). Please select a Saturday.',
    summerWeeklyError:
      'Stays touching July or August must be Saturday to Saturday in 7-night multiples (7, 14, 21… nights).',
    legendAvailable: 'Available',
    legendBlocked: 'Booked / Airbnb',
    legendSelected: 'Your stay',
    blockedTooltip: 'Unavailable — Booked on Airbnb',
    selectPrompt: 'Select your check-in and check-out dates',
    selectCheckoutPrompt: 'Now select your check-out date',
    minNightsError: (n) => `Minimum stay is ${n} nights. Please choose a later check-out date.`,
    overlapError: 'Your selection includes dates already booked on Airbnb.',
    checkInLabel: 'Check-in',
    checkOutLabel: 'Check-out',
    nightsLabel: (n) => `${n} ${n === 1 ? 'night' : 'nights'}`,
    guestsLabel: 'Guests',
    maxGuestsHint: (n) => `Up to ${n} guests · 5 bedrooms`,
    decreaseGuests: 'Decrease guests',
    increaseGuests: 'Increase guests',
    paymentOptionLabel: 'Payment option',
    depositOption: (pct) => `${pct}% Deposit now`,
    fullOption: 'Pay in full',
    nightlyLine: (avg, n) => `${avg} avg × ${n} ${n === 1 ? 'night' : 'nights'}`,
    cleaningLine: 'Final cleaning & linens',
    touristTaxLine: (rate, g, n) => `Lake Como tourist tax (${rate} × ${g} × ${n})`,
    totalLine: 'Total stay',
    dueTodayDeposit: (pct) => `Due today (${pct}% deposit)`,
    dueTodayFull: 'Due today (full stay)',
    balanceLater: (amt) => `Remaining ${amt} due 14 days before arrival.`,
    savingsHeadline: (amt) => `Save ~${amt} booking direct`,
    savingsSub: (pct) => `No ~${pct}% Airbnb guest service fee added at checkout.`,
    fullName: 'Full name',
    fullNamePlaceholder: 'Elena Rossi',
    email: 'Email address',
    emailPlaceholder: 'elena@example.com',
    phone: 'Phone / WhatsApp',
    phonePlaceholder: '+39 339 …',
    requests: 'Special requests',
    requestsPlaceholder: 'Private chef, airport transfer, baby crib, late arrival…',
    submitCta: 'Reserve & Pay Securely',
    submittingCta: 'Preparing secure checkout…',
    selectDatesFirst: 'Please select check-in & check-out dates (minimum 3 nights) first.',
    trustBadge: 'SSL · Stripe Encrypted',
    stripeSuccessTitle: 'Reservation confirmed',
    stripeSuccessBody:
      'Thank you — your Stripe payment was received. Barbara will email your arrival guide and villa keycode shortly.',
    stripeCancelledBody:
      'Checkout was cancelled. Your selected dates are still held here if you would like to try again.',
    dialogEyebrow: 'Direct Booking Request · Instant Summary',
    dialogTitle: 'Complete your reservation with Barbara',
    dialogIntro:
      'Online card checkout is in preview mode while Stripe keys are finalised. Send your confirmed dates directly to Barbara to hold the villa with zero platform fees — or book instantly on Airbnb.',
    dialogSummaryDates: 'Dates',
    dialogSummaryGuests: 'Guests',
    dialogSummaryTotal: 'Direct total',
    dialogSummaryDue: '30% deposit to hold',
    dialogSummarySavings: 'Direct savings',
    dialogSummaryGuest: 'Guest',
    dialogSummaryNotes: 'Notes',
    ctaWhatsapp: 'Send via WhatsApp to Barbara',
    ctaEmail: 'Send via Email',
    ctaAirbnb: 'Book on Airbnb',
    close: 'Close',
  },
  it: {
    syncLive: 'Sincronizzato con Airbnb · Live',
    syncDemo: 'Airbnb iCal Sync · Anteprima Demo',
    syncLoading: 'Sincronizzazione calendario Airbnb…',
    refresh: 'Aggiorna',
    lastSynced: 'Aggiornato',
    demoNote: 'La sincronizzazione live si attiva collegando AIRBNB_ICAL_URL.',
    prevMonth: 'Mese precedente',
    nextMonth: 'Mese successivo',
    clearDates: 'Cancella date',
    minNightsBadge: (n) => `Min. ${n} notti`,
    summerRulePill: (n) => `Lug–Ago: sabato–sabato · Altri mesi: minimo ${n} notti`,
    summerChangeoverTooltip: 'Luglio e agosto: cambio solo il sabato',
    summerCheckInError:
      'A luglio e agosto i soggiorni vanno da sabato a sabato (multipli di 7 notti). Selezionate un sabato.',
    summerWeeklyError:
      'I soggiorni che includono luglio o agosto devono essere da sabato a sabato (7, 14, 21… notti).',
    legendAvailable: 'Disponibile',
    legendBlocked: 'Occupato / Airbnb',
    legendSelected: 'Il vostro soggiorno',
    blockedTooltip: 'Non disponibile — Prenotato su Airbnb',
    selectPrompt: 'Selezionate check-in e check-out',
    selectCheckoutPrompt: 'Ora selezionate la data di check-out',
    minNightsError: (n) => `Il soggiorno minimo è di ${n} notti. Scegliete un check-out successivo.`,
    overlapError: 'Le date selezionate includono notti già prenotate su Airbnb.',
    checkInLabel: 'Check-in',
    checkOutLabel: 'Check-out',
    nightsLabel: (n) => `${n} ${n === 1 ? 'notte' : 'notti'}`,
    guestsLabel: 'Ospiti',
    maxGuestsHint: (n) => `Fino a ${n} ospiti · 5 camere`,
    decreaseGuests: 'Riduci ospiti',
    increaseGuests: 'Aumenta ospiti',
    paymentOptionLabel: 'Opzione di pagamento',
    depositOption: (pct) => `Acconto ${pct}% ora`,
    fullOption: 'Saldo completo',
    nightlyLine: (avg, n) => `${avg} media × ${n} ${n === 1 ? 'notte' : 'notti'}`,
    cleaningLine: 'Pulizia finale e biancheria',
    touristTaxLine: (rate, g, n) => `Tassa di soggiorno (${rate} × ${g} × ${n})`,
    totalLine: 'Totale soggiorno',
    dueTodayDeposit: (pct) => `Da pagare oggi (acconto ${pct}%)`,
    dueTodayFull: 'Da pagare oggi (intero importo)',
    balanceLater: (amt) => `Saldo residuo di ${amt} dovuto 14 giorni prima dell’arrivo.`,
    savingsHeadline: (amt) => `Risparmi ~${amt} prenotando diretto`,
    savingsSub: (pct) => `Nessun ~${pct}% di commissioni ospite Airbnb al checkout.`,
    fullName: 'Nome e cognome',
    fullNamePlaceholder: 'Elena Rossi',
    email: 'Indirizzo email',
    emailPlaceholder: 'elena@esempio.it',
    phone: 'Telefono / WhatsApp',
    phonePlaceholder: '+39 339 …',
    requests: 'Richieste speciali',
    requestsPlaceholder: 'Chef privato, transfer aeroporto, culla, arrivo tardivo…',
    submitCta: 'Prenota e paga in sicurezza',
    submittingCta: 'Apertura checkout sicuro…',
    selectDatesFirst: 'Selezionate prima le date di check-in e check-out (minimo 3 notti).',
    trustBadge: 'SSL · Crittografia Stripe',
    stripeSuccessTitle: 'Prenotazione confermata',
    stripeSuccessBody:
      'Grazie — il pagamento Stripe è andato a buon fine. Barbara vi invierà presto la guida all’arrivo.',
    stripeCancelledBody:
      'Pagamento annato. Le date selezionate restano disponibili qui se desiderate riprovare.',
    dialogEyebrow: 'Richiesta Prenotazione Diretta · Riepilogo',
    dialogTitle: 'Completa la prenotazione con Barbara',
    dialogIntro:
      'Il pagamento online con carta è in anteprima. Inviate le date a Barbara per bloccare la villa senza commissioni di piattaforma, oppure prenotate su Airbnb.',
    dialogSummaryDates: 'Date',
    dialogSummaryGuests: 'Ospiti',
    dialogSummaryTotal: 'Totale diretto',
    dialogSummaryDue: 'Acconto 30%',
    dialogSummarySavings: 'Risparmio diretto',
    dialogSummaryGuest: 'Ospite',
    dialogSummaryNotes: 'Note',
    ctaWhatsapp: 'Invia su WhatsApp a Barbara',
    ctaEmail: 'Invia tramite Email',
    ctaAirbnb: 'Prenota su Airbnb',
    close: 'Chiudi',
  },
  fr: {
    syncLive: 'Synchronisé avec Airbnb · En direct',
    syncDemo: 'Sync iCal Airbnb · Aperçu Démo',
    syncLoading: 'Synchronisation du calendrier Airbnb…',
    refresh: 'Actualiser',
    lastSynced: 'Mis à jour',
    demoNote: 'La synchronisation en direct s’active dès que AIRBNB_ICAL_URL est configuré.',
    prevMonth: 'Mois précédent',
    nextMonth: 'Mois suivant',
    clearDates: 'Effacer les dates',
    minNightsBadge: (n) => `Min. ${n} nuits`,
    summerRulePill: (n) => `Juil–Août : samedi à samedi · Autres mois : ${n} nuits min.`,
    summerChangeoverTooltip: 'Juillet & août : arrivée/départ le samedi uniquement',
    summerCheckInError:
      'En juillet et août, les séjours se font du samedi au samedi (multiples de 7 nuits). Veuillez choisir un samedi.',
    summerWeeklyError:
      'Les séjours incluant juillet ou août doivent être du samedi au samedi (7, 14, 21… nuits).',
    legendAvailable: 'Disponible',
    legendBlocked: 'Réservé / Airbnb',
    legendSelected: 'Votre séjour',
    blockedTooltip: 'Indisponible — Réservé sur Airbnb',
    selectPrompt: 'Choisissez vos dates d’arrivée et de départ',
    selectCheckoutPrompt: 'Choisissez maintenant votre date de départ',
    minNightsError: (n) => `Le séjour minimum est de ${n} nuits. Veuillez choisir un départ ultérieur.`,
    overlapError: 'Votre sélection inclut des nuits déjà réservées sur Airbnb.',
    checkInLabel: 'Arrivée',
    checkOutLabel: 'Départ',
    nightsLabel: (n) => `${n} ${n === 1 ? 'nuit' : 'nuits'}`,
    guestsLabel: 'Voyageurs',
    maxGuestsHint: (n) => `Jusqu’à ${n} voyageurs · 5 chambres`,
    decreaseGuests: 'Diminuer les voyageurs',
    increaseGuests: 'Augmenter les voyageurs',
    paymentOptionLabel: 'Option de paiement',
    depositOption: (pct) => `Acompte ${pct}% maintenant`,
    fullOption: 'Payer en totalité',
    nightlyLine: (avg, n) => `${avg} moy. × ${n} ${n === 1 ? 'nuit' : 'nuits'}`,
    cleaningLine: 'Ménage de fin de séjour & linge',
    touristTaxLine: (rate, g, n) => `Taxe de séjour (${rate} × ${g} × ${n})`,
    totalLine: 'Total du séjour',
    dueTodayDeposit: (pct) => `À régler aujourd’hui (acompte ${pct}%)`,
    dueTodayFull: 'À régler aujourd’hui (totalité)',
    balanceLater: (amt) => `Solde de ${amt} dû 14 jours avant l’arrivée.`,
    savingsHeadline: (amt) => `Économisez ~${amt} en réservant en direct`,
    savingsSub: (pct) => `Aucun frais de service voyageur Airbnb (~${pct}%).`,
    fullName: 'Nom complet',
    fullNamePlaceholder: 'Camille Laurent',
    email: 'Adresse e-mail',
    emailPlaceholder: 'camille@exemple.fr',
    phone: 'Téléphone / WhatsApp',
    phonePlaceholder: '+33 6 …',
    requests: 'Demandes particulières',
    requestsPlaceholder: 'Chef privé, transfert aéroport, lit bébé, arrivée tardive…',
    submitCta: 'Réserver & payer en sécurité',
    submittingCta: 'Préparation du paiement sécurisé…',
    selectDatesFirst: 'Veuillez d’abord sélectionner vos dates (minimum 3 nuits).',
    trustBadge: 'SSL · Chiffrement Stripe',
    stripeSuccessTitle: 'Réservation confirmée',
    stripeSuccessBody:
      'Merci — votre paiement Stripe a été accepté. Barbara vous enverra bientôt le guide d’arrivée.',
    stripeCancelledBody:
      'Paiement annulé. Vos dates restent sélectionnées si vous souhaitez réessayer.',
    dialogEyebrow: 'Demande de réservation directe · Récapitulatif',
    dialogTitle: 'Finalisez votre réservation avec Barbara',
    dialogIntro:
      'Le paiement par carte en ligne est en mode aperçu. Envoyez vos dates directement à Barbara pour bloquer la villa sans frais de plateforme, ou réservez sur Airbnb.',
    dialogSummaryDates: 'Dates',
    dialogSummaryGuests: 'Voyageurs',
    dialogSummaryTotal: 'Total direct',
    dialogSummaryDue: 'Acompte 30%',
    dialogSummarySavings: 'Économie directe',
    dialogSummaryGuest: 'Voyageur',
    dialogSummaryNotes: 'Notes',
    ctaWhatsapp: 'Envoyer par WhatsApp à Barbara',
    ctaEmail: 'Envoyer par e-mail',
    ctaAirbnb: 'Réserver sur Airbnb',
    close: 'Fermer',
  },
  de: {
    syncLive: 'Mit Airbnb synchronisiert · Live',
    syncDemo: 'Airbnb iCal Sync · Demo-Vorschau',
    syncLoading: 'Airbnb-Kalender wird synchronisiert…',
    refresh: 'Aktualisieren',
    lastSynced: 'Aktualisiert',
    demoNote: 'Die Live-Synchronisation startet, sobald AIRBNB_ICAL_URL hinterlegt ist.',
    prevMonth: 'Vorheriger Monat',
    nextMonth: 'Nächster Monat',
    clearDates: 'Daten löschen',
    minNightsBadge: (n) => `Min. ${n} Nächte`,
    summerRulePill: (n) => `Jul–Aug: Samstag bis Samstag · Übrige Monate: mind. ${n} Nächte`,
    summerChangeoverTooltip: 'Juli & August: An-/Abreise nur samstags',
    summerCheckInError:
      'Im Juli und August sind Aufenthalte nur Samstag bis Samstag (7-Nächte-Schritte) möglich. Bitte wählen Sie einen Samstag.',
    summerWeeklyError:
      'Aufenthalte mit Juli- oder Augustnächten müssen Samstag bis Samstag in 7-Nächte-Schritten (7, 14, 21…) liegen.',
    legendAvailable: 'Verfügbar',
    legendBlocked: 'Belegt / Airbnb',
    legendSelected: 'Ihr Aufenthalt',
    blockedTooltip: 'Nicht verfügbar — Auf Airbnb gebucht',
    selectPrompt: 'An- und Abreisedatum wählen',
    selectCheckoutPrompt: 'Wählen Sie nun Ihr Abreisedatum',
    minNightsError: (n) => `Der Mindestaufenthalt beträgt ${n} Nächte. Bitte wählen Sie ein späteres Abreisedatum.`,
    overlapError: 'Ihre Auswahl enthält bereits auf Airbnb gebuchte Nächte.',
    checkInLabel: 'Check-in',
    checkOutLabel: 'Check-out',
    nightsLabel: (n) => `${n} ${n === 1 ? 'Nacht' : 'Nächte'}`,
    guestsLabel: 'Gäste',
    maxGuestsHint: (n) => `Bis zu ${n} Gäste · 5 Schlafzimmer`,
    decreaseGuests: 'Gäste verringern',
    increaseGuests: 'Gäste erhöhen',
    paymentOptionLabel: 'Zahlungsoption',
    depositOption: (pct) => `${pct}% Anzahlung jetzt`,
    fullOption: 'Vollständig zahlen',
    nightlyLine: (avg, n) => `${avg} Ø × ${n} ${n === 1 ? 'Nacht' : 'Nächte'}`,
    cleaningLine: 'Endreinigung & Bettwäsche',
    touristTaxLine: (rate, g, n) => `Kurtaxe (${rate} × ${g} × ${n})`,
    totalLine: 'Gesamtpreis',
    dueTodayDeposit: (pct) => `Heute fällig (${pct}% Anzahlung)`,
    dueTodayFull: 'Heute fällig (Gesamtbetrag)',
    balanceLater: (amt) => `Restbetrag von ${amt} fällig 14 Tage vor Anreise.`,
    savingsHeadline: (amt) => `Sparen Sie ~${amt} bei Direktbuchung`,
    savingsSub: (pct) => `Keine ~${pct}% Airbnb-Servicegebühr an der Kasse.`,
    fullName: 'Vollständiger Name',
    fullNamePlaceholder: 'Lukas Weber',
    email: 'E-Mail-Adresse',
    emailPlaceholder: 'lukas@beispiel.de',
    phone: 'Telefon / WhatsApp',
    phonePlaceholder: '+49 170 …',
    requests: 'Besondere Wünsche',
    requestsPlaceholder: 'Privatkoch, Flughafentransfer, Babybett, späte Anreise…',
    submitCta: 'Sicher reservieren & zahlen',
    submittingCta: 'Sicherer Checkout wird geladen…',
    selectDatesFirst: 'Bitte wählen Sie zuerst An- und Abreisedatum (mindestens 3 Nächte).',
    trustBadge: 'SSL · Stripe-verschlüsselt',
    stripeSuccessTitle: 'Buchung bestätigt',
    stripeSuccessBody:
      'Vielen Dank — Ihre Stripe-Zahlung ist eingegangen. Barbara sendet Ihnen in Kürze alle Anreiseinfos.',
    stripeCancelledBody:
      'Zahlung abgebrochen. Ihre ausgewählten Daten bleiben hier gespeichert, falls Sie es erneut versuchen möchten.',
    dialogEyebrow: 'Direktbuchungsanfrage · Zusammenfassung',
    dialogTitle: 'Reservierung mit Barbara abschließen',
    dialogIntro:
      'Die Online-Kartenzahlung befindet sich im Vorschaumodus. Senden Sie Ihre Reisedaten direkt an Barbara, um die Villa ohne Plattformgebühren zu reservieren — oder buchen Sie über Airbnb.',
    dialogSummaryDates: 'Reisedaten',
    dialogSummaryGuests: 'Gäste',
    dialogSummaryTotal: 'Direktpreis',
    dialogSummaryDue: '30% Anzahlung',
    dialogSummarySavings: 'Direktersparnis',
    dialogSummaryGuest: 'Gast',
    dialogSummaryNotes: 'Hinweise',
    ctaWhatsapp: 'Per WhatsApp an Barbara senden',
    ctaEmail: 'Per E-Mail senden',
    ctaAirbnb: 'Auf Airbnb buchen',
    close: 'Schließen',
  },
};

/* -------------------------------------------------------------------------- */
/*  iCalendar (.ics) Parser                                                   */
/* -------------------------------------------------------------------------- */

function parseICalDateToUTC(rawValue) {
  if (!rawValue) return null;
  const match = /^(\d{4})(\d{2})(\d{2})/.exec(rawValue.trim());
  if (!match) return null;
  return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
}

function toIsoDateUTC(date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseIsoToUTC(iso) {
  if (typeof iso !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return date;
}

function addDaysIso(iso, deltaDays) {
  const d = parseIsoToUTC(iso);
  if (!d) return '';
  d.setUTCDate(d.getUTCDate() + deltaDays);
  return toIsoDateUTC(d);
}

/**
 * Parse raw iCalendar (.ics) text into a sorted, unique array of YYYY-MM-DD
 * blocked night strings. Per RFC 5545, DTEND for VALUE=DATE is exclusive.
 */
export function parseICS(icsText) {
  if (!icsText || typeof icsText !== 'string') return [];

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
        const endMs =
          dtEnd && dtEnd.getTime() > startMs ? dtEnd.getTime() : startMs + 86400000;
        const cappedEndMs = Math.min(endMs, startMs + 366 * 86400000);

        for (let ms = startMs; ms < cappedEndMs; ms += 86400000) {
          blocked.add(toIsoDateUTC(new Date(ms)));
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
      dtStart = parseICalDateToUTC(valPart);
    } else if (propName === 'DTEND') {
      dtEnd = parseICalDateToUTC(valPart);
    } else if (propName === 'STATUS') {
      status = valPart.trim().toUpperCase();
    }
  }

  return Array.from(blocked).sort();
}

/* -------------------------------------------------------------------------- */
/*  Helpers: Formatting, Demo Ranges, Pricing, Escaping                       */
/* -------------------------------------------------------------------------- */

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTodayIsoLocal() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function buildDemoBlockedDates() {
  const today = getTodayIsoLocal();
  const spans = [
    [9, 4],
    [25, 5],
    [44, 3],
    [66, 6],
  ];
  const dates = [];
  for (const [offset, length] of spans) {
    for (let i = 0; i < length; i += 1) {
      dates.push(addDaysIso(today, offset + i));
    }
  }
  return dates;
}

function formatEur(amount, locale) {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: SITE_CONFIG.pricing.currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${SITE_CONFIG.pricing.symbol}${Math.round(amount)}`;
  }
}

function formatReadableDate(iso, locale) {
  const d = parseIsoToUTC(iso);
  if (!d) return '—';
  return new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

function computePricing(checkInIso, checkOutIso, guests) {
  const start = parseIsoToUTC(checkInIso);
  const end = parseIsoToUTC(checkOutIso);
  if (!start || !end || end <= start) return null;

  let nights = 0;
  let accommodation = 0;
  for (let ms = start.getTime(); ms < end.getTime(); ms += 86400000) {
    accommodation += SITE_CONFIG.pricing.getNightlyRate(toIsoDateUTC(new Date(ms)));
    nights += 1;
  }

  const cleaningFee = SITE_CONFIG.pricing.cleaningFee;
  const touristTax = SITE_CONFIG.pricing.touristTaxPerGuestNight * guests * nights;
  const total = accommodation + cleaningFee + touristTax;
  const depositDue = Math.round((total * SITE_CONFIG.pricing.depositPercent) / 100);
  const airbnbFeeSaved = Math.round(
    (total * SITE_CONFIG.pricing.airbnbFeeSavingsPercent) / 100,
  );
  const avgNightly = Math.round(accommodation / nights);

  return {
    nights,
    avgNightly,
    accommodation,
    cleaningFee,
    touristTax,
    total,
    depositDue,
    balanceAfterDeposit: total - depositDue,
    airbnbFeeSaved,
  };
}

/* -------------------------------------------------------------------------- */
/*  Complementary Styles (harmonizes with styles/main.css)                    */
/* -------------------------------------------------------------------------- */

function injectBookingStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('villa-booking-styles')) return;

  const style = document.createElement('style');
  style.id = 'villa-booking-styles';
  style.textContent = `
.vb-banner {
  margin-bottom: 18px;
  padding: 13px 16px;
  border-radius: 0;
  border: 1px solid var(--rule-strong, rgba(20, 46, 42, 0.28));
  background: var(--lime, #e3f081);
  color: var(--ink, #142e2a);
  font-size: 0.9rem;
}
.vb-banner.is-cancelled {
  background: #f8ece6;
  border-color: rgba(160, 67, 43, 0.38);
}
.vb-sync-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}
.vb-sync-meta {
  font-size: 0.77rem;
  opacity: 0.72;
}
.vb-refresh-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 0;
  border: 1px solid var(--rule-strong, rgba(20, 46, 42, 0.28));
  background: transparent;
  color: var(--ink, #142e2a);
  font-size: 0.72rem;
  font-weight: 650;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
}
.vb-refresh-btn:hover { background: var(--paper-warm, rgba(20, 46, 42, 0.06)); border-color: var(--ink, #142e2a); }
.vb-refresh-btn[data-loading="true"] .vb-refresh-icon {
  display: inline-block;
  animation: vb-spin 0.9s linear infinite;
}
@keyframes vb-spin { to { transform: rotate(360deg); } }

.vb-cal-status {
  font-size: 0.92rem;
  font-weight: 550;
  min-width: 0;
  overflow-wrap: break-word;
}
.vb-cal-status.is-error { color: var(--red, #a0432b); }
.vb-cal-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.vb-clear-btn {
  height: 36px;
  padding: 0 12px;
  border-radius: 0;
  border: 1px solid var(--rule-strong, rgba(20, 46, 42, 0.28));
  font-size: 0.72rem;
  font-weight: 650;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.vb-clear-btn:hover:not(:disabled) { background: var(--paper-warm, rgba(20, 46, 42, 0.06)); border-color: var(--ink, #142e2a); }
.vb-clear-btn:disabled,
.cal-nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }

@media (max-width: 680px) {
  .vb-month:nth-child(2) { display: none; }
}
.cal-month-title { text-transform: capitalize; }
.cal-day.preview-range {
  background: rgba(227, 240, 129, 0.45);
  border-radius: 0;
}
.cal-day.is-today:not(.selected) {
  box-shadow: inset 0 0 0 1px var(--rule-strong, rgba(20, 46, 42, 0.4));
}
.cal-day.is-changeover:not(.selected) {
  box-shadow: inset 0 0 0 1.5px rgba(20, 46, 42, 0.42);
  font-weight: 650;
}
.cal-day.non-changeover:not(.selected):not(.in-range) {
  opacity: 0.46;
}
.vb-day-spacer { aspect-ratio: 1; }
.vb-min-pill {
  padding: 5px 12px;
  border-radius: 0;
  border: 1px solid var(--rule-strong, rgba(20, 46, 42, 0.24));
  background: rgba(20, 46, 42, 0.06);
  font-weight: 650;
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  max-width: 100%;
  overflow-wrap: break-word;
}
.vb-min-pill.is-summer {
  background: var(--lime, #e3f081);
  color: var(--ink, #142e2a);
}
.vb-demo-hint {
  margin-top: 10px;
  font-size: 0.75rem;
  opacity: 0.68;
}

.vb-row-control {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 12px;
}
.vb-row-control > div:first-child {
  min-width: 0;
}
.vb-subhint {
  font-size: 0.75rem;
  color: var(--ink-muted, rgba(20, 46, 42, 0.68));
}
.vb-stepper {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.vb-stepper button {
  width: 32px;
  height: 32px;
  border-radius: 0;
  border: 1px solid var(--rule-strong, rgba(20, 46, 42, 0.28));
  font-weight: 650;
  display: inline-grid;
  place-items: center;
}
.vb-stepper button:disabled { opacity: 0.35; cursor: not-allowed; }
.vb-stepper span { min-width: 24px; text-align: center; font-weight: 650; }
.vb-balance-note {
  font-size: 0.76rem;
  color: var(--ink-muted, rgba(20, 46, 42, 0.7));
}
.vb-form {
  display: grid;
  gap: 12px;
}
.vb-form-error {
  padding: 10px 12px;
  border-radius: 0;
  border: 1px solid rgba(160, 67, 43, 0.35);
  background: #f8ece6;
  color: var(--red, #a0432b);
  font-size: 0.84rem;
  font-weight: 550;
}
.vb-submit-btn {
  width: 100%;
  justify-content: center;
}
.vb-submit-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* Fallback Modal Internals */
dialog.booking-modal,
.vb-dialog {
  border-radius: 0;
  max-height: 92svh;
  max-height: 92dvh;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: auto;
}
.vb-dialog-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 10px;
}
.vb-dialog-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  opacity: 0.7;
  margin-bottom: 4px;
}
.vb-dialog-title {
  font-family: var(--serif, Georgia, serif);
  font-style: italic;
  font-size: clamp(1.45rem, 3vw, 1.95rem);
  line-height: 1.05;
  margin: 0;
}
.vb-dialog-close {
  width: 34px;
  height: 34px;
  border-radius: 0;
  border: 1px solid var(--rule-strong, rgba(20, 46, 42, 0.28));
  font-size: 1.2rem;
  line-height: 1;
  flex: none;
  display: inline-grid;
  place-items: center;
}
.vb-dialog-summary {
  background: var(--paper, #f6f3e8);
  border: 1px solid var(--rule-strong, rgba(20, 46, 42, 0.24));
  border-radius: 0;
  padding: 14px 16px;
  margin: 14px 0 18px;
  font-size: 0.88rem;
  display: grid;
  gap: 6px;
}
.vb-dialog-summary-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
}
.vb-dialog-summary-row > * {
  min-width: 0;
  overflow-wrap: anywhere;
}
.vb-dialog-actions {
  display: grid;
  gap: 10px;
}
.vb-dialog-btn {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 13px 18px;
  border-radius: 0;
  font-weight: 650;
  font-size: 0.82rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  border: 1px solid var(--rule-strong, rgba(20, 46, 42, 0.28));
  color: var(--ink, #142e2a);
  background: #ffffff;
}
.vb-dialog-btn.is-primary {
  background: var(--ink, #142e2a);
  color: #ffffff;
  border-color: var(--ink, #142e2a);
}
.vb-dialog-btn.is-lime {
  background: var(--lime, #e3f081);
  color: var(--ink, #142e2a);
  border-color: var(--ink, #142e2a);
}
@media (max-width: 1024px) {
  .vb-clear-btn,
  .vb-refresh-btn {
    height: auto;
    min-height: 44px;
    min-width: 44px;
    padding: 6px 14px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .vb-stepper button,
  .vb-dialog-close {
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
  }
  .vb-dialog-btn {
    min-height: 44px;
  }
}
@media (max-width: 520px), (max-height: 520px) {
  dialog.booking-modal,
  .vb-dialog {
    width: calc(100vw - 16px);
    max-width: calc(100vw - 16px);
    padding: 18px 16px;
  }
}
`;
  document.head.appendChild(style);
}

/* -------------------------------------------------------------------------- */
/*  Main Booking System Initializer                                           */
/* -------------------------------------------------------------------------- */

export function initBookingSystem({ rootEl, getLocale } = {}) {
  if (!rootEl) {
    return {
      setLocale() {},
      refreshCalendar() {},
      setDates() {},
    };
  }

  injectBookingStyles();

  // Mount into existing .booking-grid / cards if present, or create them
  let calendarCard = rootEl.querySelector('.booking-calendar-card');
  let summaryCard = rootEl.querySelector('.booking-summary-card');
  if (!calendarCard || !summaryCard) {
    rootEl.innerHTML = `
      <div class="booking-grid">
        <div class="booking-calendar-card"></div>
        <div class="booking-summary-card"></div>
      </div>
    `;
    calendarCard = rootEl.querySelector('.booking-calendar-card');
    summaryCard = rootEl.querySelector('.booking-summary-card');
  }

  const now = new Date();
  const minMonthDate = new Date(Date.UTC(now.getFullYear(), now.getMonth(), 1));

  const initialLocale =
    typeof getLocale === 'function' ? getLocale() : document.documentElement.lang || 'en';

  const state = {
    locale: SUPPORTED_LOCALES.has(initialLocale) ? initialLocale : 'en',
    viewYear: now.getFullYear(),
    viewMonth: now.getMonth(),
    blockedDates: new Set(buildDemoBlockedDates()),
    syncMode: 'loading', // 'loading' | 'live' | 'demo'
    syncedAt: null,
    isRefreshing: false,
    checkIn: '',
    checkOut: '',
    hoverDate: '',
    guests: 4,
    paymentMode: 'deposit', // 'deposit' | 'full'
    calendarNotice: '', // '' | 'minNights' | 'overlap'
    formError: '',
    isSubmitting: false,
    guest: {
      name: '',
      email: '',
      phone: '',
      notes: '',
    },
    checkoutBanner: (() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const status = params.get('booking');
        return status === 'success' || status === 'cancelled' ? status : '';
      } catch {
        return '';
      }
    })(),
  };

  const t = () => COPY[state.locale] || COPY.en;
  const summerRule = SITE_CONFIG.calendar.summerWeeklyRule || {
    months: [7, 8],
    changeoverDay: 6,
    minNights: 7,
  };

  function isSummerMonthIso(iso) {
    if (!iso) return false;
    const month = Number(iso.slice(5, 7));
    return summerRule.months.includes(month);
  }

  function isChangeoverDayIso(iso) {
    const d = parseIsoToUTC(iso);
    return Boolean(d && d.getUTCDay() === summerRule.changeoverDay);
  }

  function stayTouchesSummer(startIso, endIso) {
    const start = parseIsoToUTC(startIso);
    const end = parseIsoToUTC(endIso);
    if (!start || !end) return false;
    for (let ms = start.getTime(); ms < end.getTime(); ms += 86400000) {
      const m = new Date(ms).getUTCMonth() + 1;
      if (summerRule.months.includes(m)) return true;
    }
    return false;
  }

  function validateStaySelection(startIso, endIso) {
    if (hasBlockedInRange(startIso, endIso)) return 'overlap';
    const nights = Math.round((parseIsoToUTC(endIso) - parseIsoToUTC(startIso)) / 86400000);
    if (stayTouchesSummer(startIso, endIso)) {
      if (
        !isChangeoverDayIso(startIso) ||
        !isChangeoverDayIso(endIso) ||
        nights < summerRule.minNights ||
        nights % summerRule.minNights !== 0
      ) {
        return 'summerWeekly';
      }
      return '';
    }
    if (nights < SITE_CONFIG.calendar.fallbackMinNights) {
      return 'minNights';
    }
    return '';
  }

  function hasBlockedInRange(startIso, endIso) {
    const start = parseIsoToUTC(startIso);
    const end = parseIsoToUTC(endIso);
    if (!start || !end) return false;
    for (let ms = start.getTime(); ms < end.getTime(); ms += 86400000) {
      if (state.blockedDates.has(toIsoDateUTC(new Date(ms)))) {
        return true;
      }
    }
    return false;
  }

  function getWeekdayLabels(locale) {
    const fmt = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' });
    const labels = [];
    for (let i = 0; i < 7; i += 1) {
      labels.push(fmt.format(new Date(Date.UTC(2024, 0, 1 + i))));
    }
    return labels;
  }

  function renderMonthHtml(year, monthIndex, todayIso) {
    const strings = t();
    const monthStart = new Date(Date.UTC(year, monthIndex, 1));
    const monthLabel = new Intl.DateTimeFormat(state.locale, {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(monthStart);

    const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
    const firstWeekday = (monthStart.getUTCDay() + 6) % 7;

    const weekdaysHtml = getWeekdayLabels(state.locale)
      .map((label) => `<span>${escapeHtml(label)}</span>`)
      .join('');

    const cells = [];
    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push('<span class="vb-day-spacer" aria-hidden="true"></span>');
    }

    const previewEnd =
      state.checkIn &&
      !state.checkOut &&
      state.hoverDate &&
      state.hoverDate > state.checkIn &&
      validateStaySelection(state.checkIn, state.hoverDate) === ''
        ? state.hoverDate
        : '';

    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isPast = iso < todayIso;
      const isBlocked = state.blockedDates.has(iso);
      const isStart = iso === state.checkIn;
      const isEnd = iso === state.checkOut;
      const isInRange =
        Boolean(state.checkIn && state.checkOut) &&
        iso > state.checkIn &&
        iso < state.checkOut;
      const isPreviewRange =
        Boolean(previewEnd) && iso > state.checkIn && iso <= previewEnd;
      const isToday = iso === todayIso;
      const isSummerDay = isSummerMonthIso(iso);
      const isSat = isChangeoverDayIso(iso);
      const nightlyRate = SITE_CONFIG.pricing.getNightlyRate(iso);

      const classes = ['cal-day'];
      if (isPast) classes.push('past');
      if (isBlocked && !isPast) classes.push('blocked');
      if (isStart || isEnd) classes.push('selected');
      if (isInRange) classes.push('in-range');
      if (isPreviewRange) classes.push('preview-range');
      if (isToday) classes.push('is-today');
      if (!isPast && !isBlocked && isSummerDay) {
        classes.push(isSat ? 'is-changeover' : 'non-changeover');
      }

      const disabled = isPast || isBlocked;
      const tooltipText =
        isBlocked && !isPast
          ? strings.blockedTooltip
          : !isPast && !isBlocked && isSummerDay && !isSat
            ? strings.summerChangeoverTooltip
            : '';
      const tooltipAttr = tooltipText ? ` title="${escapeHtml(tooltipText)}"` : '';
      const ariaLabel = `${formatReadableDate(iso, state.locale)}${
        isBlocked && !isPast
          ? ` — ${strings.blockedTooltip}`
          : !isPast && isSummerDay && !isSat
            ? ` — ${strings.summerChangeoverTooltip}`
            : ` — €${nightlyRate}`
      }`;

      cells.push(`
        <button
          type="button"
          class="${classes.join(' ')}"
          data-date="${iso}"
          ${disabled ? 'disabled aria-disabled="true"' : ''}
          ${isStart || isEnd ? 'aria-pressed="true"' : ''}
          aria-label="${escapeHtml(ariaLabel)}"${tooltipAttr}
        >
          <span>${day}</span>
          ${!isPast && !isBlocked ? `<span class="cal-day-price">€${nightlyRate}</span>` : ''}
        </button>
      `);
    }

    return `
      <div class="vb-month">
        <div class="cal-month-title">${escapeHtml(monthLabel)}</div>
        <div class="cal-weekdays" aria-hidden="true">${weekdaysHtml}</div>
        <div class="cal-days">${cells.join('')}</div>
      </div>
    `;
  }

  function renderCalendarCard() {
    const strings = t();
    const todayIso = getTodayIsoLocal();
    const minNights = SITE_CONFIG.calendar.fallbackMinNights;

    const pillClass = state.syncMode === 'demo' ? 'demo' : '';
    const pillLabel =
      state.syncMode === 'live'
        ? strings.syncLive
        : state.syncMode === 'demo'
          ? strings.syncDemo
          : strings.syncLoading;

    const syncedTime = state.syncedAt
      ? new Intl.DateTimeFormat(state.locale, {
          hour: '2-digit',
          minute: '2-digit',
        }).format(state.syncedAt)
      : '';

    let statusText = strings.selectPrompt;
    let statusError = false;
    if (state.calendarNotice === 'minNights') {
      statusText = strings.minNightsError(minNights);
      statusError = true;
    } else if (state.calendarNotice === 'summerCheckIn') {
      statusText = strings.summerCheckInError;
      statusError = true;
    } else if (state.calendarNotice === 'summerWeekly') {
      statusText = strings.summerWeeklyError;
      statusError = true;
    } else if (state.calendarNotice === 'overlap') {
      statusText = strings.overlapError;
      statusError = true;
    } else if (state.checkIn && !state.checkOut) {
      statusText = strings.selectCheckoutPrompt;
    } else if (state.checkIn && state.checkOut) {
      const nights = Math.round(
        (parseIsoToUTC(state.checkOut) - parseIsoToUTC(state.checkIn)) / 86400000,
      );
      statusText = `${formatReadableDate(state.checkIn, state.locale)} → ${formatReadableDate(
        state.checkOut,
        state.locale,
      )} (${strings.nightsLabel(nights)})`;
    }

    const currentViewUTC = new Date(Date.UTC(state.viewYear, state.viewMonth, 1));
    const canGoPrev = currentViewUTC > minMonthDate;

    const nextMonthDate = new Date(Date.UTC(state.viewYear, state.viewMonth + 1, 1));
    const viewingSummer =
      summerRule.months.includes(state.viewMonth + 1) ||
      summerRule.months.includes(nextMonthDate.getUTCMonth() + 1);
    const month1 = renderMonthHtml(state.viewYear, state.viewMonth, todayIso);
    const month2 = renderMonthHtml(
      nextMonthDate.getUTCFullYear(),
      nextMonthDate.getUTCMonth(),
      todayIso,
    );

    const bannerHtml =
      state.checkoutBanner === 'success'
        ? `<div class="vb-banner" role="status"><strong>${escapeHtml(
            strings.stripeSuccessTitle,
          )}:</strong> ${escapeHtml(strings.stripeSuccessBody)}</div>`
        : state.checkoutBanner === 'cancelled'
          ? `<div class="vb-banner is-cancelled" role="status">${escapeHtml(
              strings.stripeCancelledBody,
            )}</div>`
          : '';

    calendarCard.innerHTML = `
      ${bannerHtml}
      <div class="sync-bar">
        <div class="vb-sync-left">
          <span class="sync-pill ${pillClass}" role="status" aria-live="polite">
            <span class="sync-dot" aria-hidden="true"></span>
            <span>${escapeHtml(pillLabel)}</span>
          </span>
          ${
            syncedTime
              ? `<span class="vb-sync-meta">${escapeHtml(strings.lastSynced)} ${escapeHtml(
                  syncedTime,
                )}</span>`
              : ''
          }
        </div>
        <button
          type="button"
          class="vb-refresh-btn"
          data-action="refresh"
          data-loading="${state.isRefreshing ? 'true' : 'false'}"
          ${state.isRefreshing ? 'disabled' : ''}
        >
          <span class="vb-refresh-icon" aria-hidden="true">↻</span>
          <span>${escapeHtml(strings.refresh)}</span>
        </button>
      </div>

      <div class="cal-toolbar">
        <div class="vb-cal-status ${statusError ? 'is-error' : ''}" aria-live="polite">
          ${escapeHtml(statusText)}
        </div>
        <div class="vb-cal-actions">
          <button
            type="button"
            class="vb-clear-btn"
            data-action="clear"
            ${!state.checkIn && !state.checkOut ? 'disabled' : ''}
          >
            ${escapeHtml(strings.clearDates)}
          </button>
          <button
            type="button"
            class="cal-nav-btn"
            data-action="prev-month"
            aria-label="${escapeHtml(strings.prevMonth)}"
            ${!canGoPrev ? 'disabled' : ''}
          >‹</button>
          <button
            type="button"
            class="cal-nav-btn"
            data-action="next-month"
            aria-label="${escapeHtml(strings.nextMonth)}"
          >›</button>
        </div>
      </div>

      <div class="cal-months">${month1}${month2}</div>

      <div class="cal-legend">
        <div class="cal-legend-items">
          <span class="cal-legend-item"><span class="legend-swatch"></span>${escapeHtml(
            strings.legendAvailable,
          )}</span>
          <span class="cal-legend-item"><span class="legend-swatch blk"></span>${escapeHtml(
            strings.legendBlocked,
          )}</span>
          <span class="cal-legend-item"><span class="legend-swatch sel"></span>${escapeHtml(
            strings.legendSelected,
          )}</span>
        </div>
        <span class="vb-min-pill ${viewingSummer ? 'is-summer' : ''}">${escapeHtml(
          strings.summerRulePill(minNights),
        )}</span>
      </div>
      ${
        state.syncMode === 'demo'
          ? `<p class="vb-demo-hint">${escapeHtml(strings.demoNote)}</p>`
          : ''
      }
    `;
  }

  function renderSummaryCard() {
    const strings = t();
    const pricing =
      state.checkIn && state.checkOut
        ? computePricing(state.checkIn, state.checkOut, state.guests)
        : null;

    const depositPct = SITE_CONFIG.pricing.depositPercent;
    const isDeposit = state.paymentMode === 'deposit';
    const dueNow = pricing
      ? isDeposit
        ? pricing.depositDue
        : pricing.total
      : 0;

    const breakdownHtml = pricing
      ? `
        <div class="price-breakdown" aria-live="polite">
          <div class="price-row">
            <span>${escapeHtml(
              strings.nightlyLine(formatEur(pricing.avgNightly, state.locale), pricing.nights),
            )}</span>
            <span>${escapeHtml(formatEur(pricing.accommodation, state.locale))}</span>
          </div>
          <div class="price-row">
            <span>${escapeHtml(strings.cleaningLine)}</span>
            <span>${escapeHtml(formatEur(pricing.cleaningFee, state.locale))}</span>
          </div>
          ${
            pricing.touristTax > 0
              ? `<div class="price-row">
            <span>${escapeHtml(
              strings.touristTaxLine(
                formatEur(SITE_CONFIG.pricing.touristTaxPerGuestNight, state.locale),
                state.guests,
                pricing.nights,
              ),
            )}</span>
            <span>${escapeHtml(formatEur(pricing.touristTax, state.locale))}</span>
          </div>`
              : ''
          }
          <div class="price-row total">
            <span>${escapeHtml(strings.totalLine)}</span>
            <span>${escapeHtml(formatEur(pricing.total, state.locale))}</span>
          </div>
          <div class="price-row total">
            <span>${escapeHtml(
              isDeposit ? strings.dueTodayDeposit(depositPct) : strings.dueTodayFull,
            )}</span>
            <span>${escapeHtml(formatEur(dueNow, state.locale))}</span>
          </div>
          ${
            isDeposit
              ? `<div class="vb-balance-note">${escapeHtml(
                  strings.balanceLater(formatEur(pricing.balanceAfterDeposit, state.locale)),
                )}</div>`
              : ''
          }
        </div>
        <div class="savings-banner">
          <div>
            <strong>${escapeHtml(
              strings.savingsHeadline(formatEur(pricing.airbnbFeeSaved, state.locale)),
            )}</strong>
            <div class="vb-subhint">${escapeHtml(
              strings.savingsSub(SITE_CONFIG.pricing.airbnbFeeSavingsPercent),
            )}</div>
          </div>
          <span aria-hidden="true">✦</span>
        </div>
      `
      : `
        <div class="savings-banner">
          <div>
            <strong>${escapeHtml(
              strings.savingsHeadline(`${SITE_CONFIG.pricing.airbnbFeeSavingsPercent}%`),
            )}</strong>
            <div class="vb-subhint">${escapeHtml(
              strings.savingsSub(SITE_CONFIG.pricing.airbnbFeeSavingsPercent),
            )}</div>
          </div>
          <span aria-hidden="true">✦</span>
        </div>
      `;

    const trustChips = [
      ...SITE_CONFIG.payments.acceptedMethods,
      strings.trustBadge,
    ]
      .map((label) => `<span class="pay-chip">${escapeHtml(label)}</span>`)
      .join('');

    summaryCard.innerHTML = `
      <div class="booking-dates-readout">
        <div class="date-box">
          <small>${escapeHtml(strings.checkInLabel)} · ${escapeHtml(
            SITE_CONFIG.calendar.checkInTime,
          )}</small>
          <strong>${escapeHtml(
            state.checkIn ? formatReadableDate(state.checkIn, state.locale) : '—',
          )}</strong>
        </div>
        <div class="date-box">
          <small>${escapeHtml(strings.checkOutLabel)} · ${escapeHtml(
            SITE_CONFIG.calendar.checkOutTime,
          )}</small>
          <strong>${escapeHtml(
            state.checkOut ? formatReadableDate(state.checkOut, state.locale) : '—',
          )}</strong>
        </div>
      </div>

      <div class="vb-row-control">
        <div>
          <strong>${escapeHtml(strings.guestsLabel)}</strong>
          <div class="vb-subhint">${escapeHtml(
            strings.maxGuestsHint(SITE_CONFIG.property.maxGuests),
          )}</div>
        </div>
        <div class="vb-stepper">
          <button
            type="button"
            data-action="guests-dec"
            aria-label="${escapeHtml(strings.decreaseGuests)}"
            ${state.guests <= 1 ? 'disabled' : ''}
          >−</button>
          <span aria-live="polite">${state.guests}</span>
          <button
            type="button"
            data-action="guests-inc"
            aria-label="${escapeHtml(strings.increaseGuests)}"
            ${state.guests >= SITE_CONFIG.property.maxGuests ? 'disabled' : ''}
          >+</button>
        </div>
      </div>

      <div class="payment-mode-toggle" role="group" aria-label="${escapeHtml(
        strings.paymentOptionLabel,
      )}">
        <button
          type="button"
          class="payment-mode-btn"
          data-action="pay-deposit"
          aria-pressed="${isDeposit ? 'true' : 'false'}"
        >
          <strong>${escapeHtml(strings.depositOption(depositPct))}</strong>
        </button>
        <button
          type="button"
          class="payment-mode-btn"
          data-action="pay-full"
          aria-pressed="${!isDeposit ? 'true' : 'false'}"
        >
          <strong>${escapeHtml(strings.fullOption)}</strong>
        </button>
      </div>

      ${breakdownHtml}

      <form class="vb-form" novalidate>
        <div class="booking-field">
          <label for="vb-guest-name">${escapeHtml(strings.fullName)}</label>
          <input
            id="vb-guest-name"
            name="name"
            type="text"
            required
            minlength="2"
            autocomplete="name"
            placeholder="${escapeHtml(strings.fullNamePlaceholder)}"
            value="${escapeHtml(state.guest.name)}"
          />
        </div>
        <div class="booking-field">
          <label for="vb-guest-email">${escapeHtml(strings.email)}</label>
          <input
            id="vb-guest-email"
            name="email"
            type="email"
            required
            autocomplete="email"
            placeholder="${escapeHtml(strings.emailPlaceholder)}"
            value="${escapeHtml(state.guest.email)}"
          />
        </div>
        <div class="booking-field">
          <label for="vb-guest-phone">${escapeHtml(strings.phone)}</label>
          <input
            id="vb-guest-phone"
            name="phone"
            type="tel"
            required
            autocomplete="tel"
            placeholder="${escapeHtml(strings.phonePlaceholder)}"
            value="${escapeHtml(state.guest.phone)}"
          />
        </div>
        <div class="booking-field">
          <label for="vb-guest-notes">${escapeHtml(strings.requests)}</label>
          <textarea
            id="vb-guest-notes"
            name="notes"
            rows="2"
            placeholder="${escapeHtml(strings.requestsPlaceholder)}"
          >${escapeHtml(state.guest.notes)}</textarea>
        </div>

        ${
          state.formError
            ? `<div class="vb-form-error" role="alert">${escapeHtml(state.formError)}</div>`
            : ''
        }

        <button
          type="submit"
          class="button vb-submit-btn"
          ${state.isSubmitting ? 'disabled' : ''}
        >
          <span>${escapeHtml(
            state.isSubmitting ? strings.submittingCta : strings.submitCta,
          )}</span>
          <span aria-hidden="true">→</span>
        </button>
      </form>

      <div class="payment-trust" aria-label="Accepted payment methods">
        ${trustChips}
      </div>
    `;
  }

  function renderAll() {
    renderCalendarCard();
    renderSummaryCard();
  }

  function openConfirmationDialog(pricing) {
    const strings = t();
    let dialog = rootEl.querySelector('dialog.booking-modal');
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'booking-modal';
      rootEl.appendChild(dialog);
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
      });
    }

    const totalStr = formatEur(pricing.total, state.locale);
    const depositStr = formatEur(pricing.depositDue, state.locale);
    const savedStr = formatEur(pricing.airbnbFeeSaved, state.locale);
    const datesSummary = `${state.checkIn} → ${state.checkOut} (${strings.nightsLabel(
      pricing.nights,
    )})`;

    const messageLines = [
      `Hello ${SITE_CONFIG.contact.host}! I would like to book ${SITE_CONFIG.property.name} (CIN ${SITE_CONFIG.property.cin}).`,
      `Dates: ${state.checkIn} to ${state.checkOut} (${pricing.nights} nights)`,
      `Guests: ${state.guests}`,
      `Direct total: ${totalStr} (30% deposit: ${depositStr})`,
      `Guest: ${state.guest.name} | ${state.guest.email} | ${state.guest.phone}`,
    ];
    if (state.guest.notes.trim()) {
      messageLines.push(`Special requests: ${state.guest.notes.trim()}`);
    }
    const encodedBody = encodeURIComponent(messageLines.join('\n'));
    const encodedSubject = encodeURIComponent(
      `Direct Booking Request: ${state.checkIn} to ${state.checkOut} (${state.guests} guests)`,
    );

    const whatsappHref = `${SITE_CONFIG.contact.whatsapp}?text=${encodedBody}`;
    const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodedSubject}&body=${encodedBody}`;
    const airbnbHref = `${SITE_CONFIG.property.airbnbUrl}?check_in=${encodeURIComponent(
      state.checkIn,
    )}&check_out=${encodeURIComponent(state.checkOut)}&adults=${encodeURIComponent(
      String(state.guests),
    )}`;

    dialog.innerHTML = `
      <div class="vb-dialog-head">
        <div>
          <div class="vb-dialog-eyebrow">${escapeHtml(strings.dialogEyebrow)}</div>
          <h3 class="vb-dialog-title">${escapeHtml(strings.dialogTitle)}</h3>
        </div>
        <button type="button" class="vb-dialog-close" aria-label="${escapeHtml(
          strings.close,
        )}">×</button>
      </div>
      <p style="font-size:0.92rem;line-height:1.5;margin:0;">${escapeHtml(
        strings.dialogIntro,
      )}</p>
      <div class="vb-dialog-summary">
        <div class="vb-dialog-summary-row">
          <span>${escapeHtml(strings.dialogSummaryDates)}</span>
          <strong>${escapeHtml(datesSummary)}</strong>
        </div>
        <div class="vb-dialog-summary-row">
          <span>${escapeHtml(strings.dialogSummaryGuests)}</span>
          <strong>${state.guests}</strong>
        </div>
        <div class="vb-dialog-summary-row">
          <span>${escapeHtml(strings.dialogSummaryTotal)}</span>
          <strong>${escapeHtml(totalStr)}</strong>
        </div>
        <div class="vb-dialog-summary-row">
          <span>${escapeHtml(strings.dialogSummaryDue)}</span>
          <strong>${escapeHtml(depositStr)}</strong>
        </div>
        <div class="vb-dialog-summary-row">
          <span>${escapeHtml(strings.dialogSummarySavings)}</span>
          <strong>~${escapeHtml(savedStr)}</strong>
        </div>
        <div class="vb-dialog-summary-row">
          <span>${escapeHtml(strings.dialogSummaryGuest)}</span>
          <span>${escapeHtml(state.guest.name)} (${escapeHtml(state.guest.email)})</span>
        </div>
        ${
          state.guest.notes.trim()
            ? `<div class="vb-dialog-summary-row"><span>${escapeHtml(
                strings.dialogSummaryNotes,
              )}</span><span>${escapeHtml(state.guest.notes.trim())}</span></div>`
            : ''
        }
      </div>
      <div class="vb-dialog-actions">
        <a class="vb-dialog-btn is-lime" href="${whatsappHref}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(strings.ctaWhatsapp)}</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a class="vb-dialog-btn is-primary" href="${mailtoHref}">
          <span>${escapeHtml(strings.ctaEmail)}</span>
          <span aria-hidden="true">→</span>
        </a>
        <a class="vb-dialog-btn" href="${airbnbHref}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(strings.ctaAirbnb)}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    `;

    dialog.querySelector('.vb-dialog-close').addEventListener('click', () => {
      dialog.close();
    });

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  /* ------------------------------------------------------------------------ */
  /*  Airbnb iCal Sync Loader                                                 */
  /* ------------------------------------------------------------------------ */

  async function refreshCalendar() {
    state.isRefreshing = true;
    renderCalendarCard();

    try {
      const sep = SITE_CONFIG.calendar.icalEndpoint.includes('?') ? '&' : '?';
      const url = `${SITE_CONFIG.calendar.icalEndpoint}${sep}_=${Date.now()}`;
      const resp = await fetch(url, { cache: 'no-store' });

      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }

      const contentType = (resp.headers.get('content-type') || '').toLowerCase();
      let dates = null;
      let syncedAt = new Date();

      if (contentType.includes('application/json')) {
        const data = await resp.json();
        if (Array.isArray(data?.blockedDates)) {
          dates = data.blockedDates;
          if (data.syncedAt) syncedAt = new Date(data.syncedAt);
        } else {
          throw new Error('Missing blockedDates array');
        }
      } else {
        const text = await resp.text();
        if (text.trim().startsWith('{')) {
          const data = JSON.parse(text);
          if (Array.isArray(data?.blockedDates)) {
            dates = data.blockedDates;
            if (data.syncedAt) syncedAt = new Date(data.syncedAt);
          } else {
            throw new Error('Unconfigured JSON response');
          }
        } else if (text.includes('BEGIN:VCALENDAR')) {
          dates = parseICS(text);
        } else {
          throw new Error('Unrecognized calendar format');
        }
      }

      state.blockedDates = new Set(dates);
      state.syncMode = 'live';
      state.syncedAt = syncedAt;

      if (state.checkIn && state.blockedDates.has(state.checkIn)) {
        state.checkIn = '';
        state.checkOut = '';
      } else if (
        state.checkIn &&
        state.checkOut &&
        hasBlockedInRange(state.checkIn, state.checkOut)
      ) {
        state.checkOut = '';
        state.calendarNotice = 'overlap';
      }
    } catch {
      state.blockedDates = new Set(buildDemoBlockedDates());
      state.syncMode = 'demo';
      state.syncedAt = new Date();
    } finally {
      state.isRefreshing = false;
      renderAll();
    }
  }

  /* ------------------------------------------------------------------------ */
  /*  Event Delegation                                                        */
  /* ------------------------------------------------------------------------ */

  function handleDateClick(dateIso) {
    state.calendarNotice = '';
    state.formError = '';

    const startingNewSelection =
      !state.checkIn || (state.checkIn && state.checkOut) || dateIso <= state.checkIn;

    if (startingNewSelection) {
      if (isSummerMonthIso(dateIso) && !isChangeoverDayIso(dateIso)) {
        state.checkIn = '';
        state.checkOut = '';
        state.hoverDate = '';
        state.calendarNotice = 'summerCheckIn';
        renderAll();
        return;
      }
      state.checkIn = dateIso;
      state.checkOut = '';
      state.hoverDate = '';
      renderAll();
      return;
    }

    const violation = validateStaySelection(state.checkIn, dateIso);
    if (violation === 'overlap') {
      state.calendarNotice = 'overlap';
      if (isSummerMonthIso(dateIso) && !isChangeoverDayIso(dateIso)) {
        state.checkIn = '';
      } else {
        state.checkIn = dateIso;
      }
      state.checkOut = '';
      state.hoverDate = '';
      renderAll();
      return;
    }

    if (violation) {
      state.calendarNotice = violation;
      renderCalendarCard();
      return;
    }

    state.checkOut = dateIso;
    state.hoverDate = '';
    renderAll();
  }

  calendarCard.addEventListener('click', (e) => {
    const dateBtn = e.target.closest('[data-date]');
    if (dateBtn && !dateBtn.disabled) {
      handleDateClick(dateBtn.dataset.date);
      return;
    }

    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn || actionBtn.disabled) return;
    const action = actionBtn.dataset.action;

    if (action === 'refresh') {
      refreshCalendar();
    } else if (action === 'clear') {
      state.checkIn = '';
      state.checkOut = '';
      state.hoverDate = '';
      state.calendarNotice = '';
      renderAll();
    } else if (action === 'prev-month') {
      const prev = new Date(Date.UTC(state.viewYear, state.viewMonth - 1, 1));
      if (prev >= minMonthDate) {
        state.viewYear = prev.getUTCFullYear();
        state.viewMonth = prev.getUTCMonth();
        renderCalendarCard();
      }
    } else if (action === 'next-month') {
      const next = new Date(Date.UTC(state.viewYear, state.viewMonth + 1, 1));
      state.viewYear = next.getUTCFullYear();
      state.viewMonth = next.getUTCMonth();
      renderCalendarCard();
    }
  });

  calendarCard.addEventListener('mouseover', (e) => {
    if (!state.checkIn || state.checkOut) return;
    const dateBtn = e.target.closest('[data-date]');
    if (!dateBtn || dateBtn.disabled) return;
    const nextHover = dateBtn.dataset.date;
    if (nextHover !== state.hoverDate) {
      state.hoverDate = nextHover;
      const buttons = calendarCard.querySelectorAll('[data-date]');
      const validPreview =
        nextHover > state.checkIn && validateStaySelection(state.checkIn, nextHover) === '';
      for (const btn of buttons) {
        const d = btn.dataset.date;
        const activePreview = validPreview && d > state.checkIn && d <= nextHover;
        btn.classList.toggle('preview-range', activePreview);
      }
    }
  });

  summaryCard.addEventListener('input', (e) => {
    const target = e.target;
    if (target.name && target.name in state.guest) {
      state.guest[target.name] = target.value;
    }
  });

  summaryCard.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn || actionBtn.disabled) return;
    const action = actionBtn.dataset.action;

    if (action === 'guests-dec' && state.guests > 1) {
      state.guests -= 1;
      renderSummaryCard();
    } else if (action === 'guests-inc' && state.guests < SITE_CONFIG.property.maxGuests) {
      state.guests += 1;
      renderSummaryCard();
    } else if (action === 'pay-deposit') {
      state.paymentMode = 'deposit';
      renderSummaryCard();
    } else if (action === 'pay-full') {
      state.paymentMode = 'full';
      renderSummaryCard();
    }
  });

  summaryCard.addEventListener('submit', async (e) => {
    const form = e.target.closest('.vb-form');
    if (!form) return;
    e.preventDefault();

    const strings = t();
    state.formError = '';

    if (!state.checkIn || !state.checkOut) {
      state.formError = strings.selectDatesFirst;
      renderSummaryCard();
      return;
    }

    const pricing = computePricing(state.checkIn, state.checkOut, state.guests);
    const stayViolation = pricing ? validateStaySelection(state.checkIn, state.checkOut) : 'minNights';
    if (!pricing || stayViolation) {
      state.formError =
        stayViolation === 'summerWeekly'
          ? strings.summerWeeklyError
          : stayViolation === 'overlap'
            ? strings.overlapError
            : strings.minNightsError(SITE_CONFIG.calendar.fallbackMinNights);
      renderSummaryCard();
      return;
    }

    if (!form.reportValidity()) {
      return;
    }

    state.isSubmitting = true;
    renderSummaryCard();

    try {
      const resp = await fetch(SITE_CONFIG.payments.checkoutEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkIn: state.checkIn,
          checkOut: state.checkOut,
          guests: state.guests,
          paymentMode: state.paymentMode,
          guest: {
            name: state.guest.name.trim(),
            email: state.guest.email.trim(),
            phone: state.guest.phone.trim(),
            notes: state.guest.notes.trim(),
          },
          locale: state.locale,
          originUrl: window.location.origin,
        }),
      });

      const contentType = (resp.headers.get('content-type') || '').toLowerCase();
      if (!contentType.includes('application/json')) {
        openConfirmationDialog(pricing);
        return;
      }

      const data = await resp.json();
      if (resp.ok && data?.url) {
        window.location.href = data.url;
        return;
      }

      if (resp.status === 503 || resp.status === 404 || data?.configured === false) {
        openConfirmationDialog(pricing);
        return;
      }

      state.formError = data?.error || strings.selectDatesFirst;
    } catch {
      openConfirmationDialog(pricing);
    } finally {
      state.isSubmitting = false;
      renderSummaryCard();
    }
  });

  /* ------------------------------------------------------------------------ */
  /*  Public Controller API                                                   */
  /* ------------------------------------------------------------------------ */

  function setLocale(code) {
    const normalized = SUPPORTED_LOCALES.has(code) ? code : 'en';
    if (normalized !== state.locale) {
      state.locale = normalized;
      renderAll();
    }
  }

  function setDates(checkIn, checkOut) {
    const start = parseIsoToUTC(checkIn);
    const end = parseIsoToUTC(checkOut);
    const todayIso = getTodayIsoLocal();
    if (!start || !end || end <= start || checkIn < todayIso) return false;

    const violation = validateStaySelection(checkIn, checkOut);
    if (violation) {
      state.calendarNotice = violation;
      renderCalendarCard();
      return false;
    }

    state.checkIn = checkIn;
    state.checkOut = checkOut;
    state.calendarNotice = '';
    state.formError = '';
    state.viewYear = start.getUTCFullYear();
    state.viewMonth = start.getUTCMonth();
    renderAll();
    return true;
  }

  renderAll();
  refreshCalendar();

  return {
    setLocale,
    refreshCalendar,
    setDates,
  };
}

export default {
  parseICS,
  initBookingSystem,
};
