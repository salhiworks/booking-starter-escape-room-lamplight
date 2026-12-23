import type { Preset } from '@profitstudio/booking-engine';

/**
 * The Cartographer's Room's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode
 * shows, and the starter set the dashboard offers an owner who has no services yet. Prices are in cents (pence).
 *
 * WHAT A BOOKING IS HERE: the whole room for ONE group of two to six people, for a fixed length, on the room's
 * one calendar. The price is for the room, never per person, and there are no seats to count. The length is the
 * hour in the study plus coats, the briefing and what happens afterwards. The buffer is the time to put
 * everything back where it was found.
 *
 * The engine opens every game at every open hour: it cannot keep one for weekday afternoons or late evenings. So
 * "Lights-On" and "Candlelight" are sold by what they ARE, not by the time of day.
 */
export const sitePreset = {
  id: 'escape-room',
  label: 'Escape Room',
  terminology: { customer: 'group', customers: 'groups', booking: 'game', bookings: 'games' },
  previewBusiness: {
    name: 'Sample Escape Room',
    currency: 'GBP',
    locale: 'en-GB',
    contact: { email: 'hello@example.com', phone: '0131 496 0133', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 120,
    maxAdvanceDays: 90,
    autoConfirm: true,
    requirePhone: true,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // Closed on Mondays: the locks are oiled and the labels rewritten.
  workingHours: [
    { weekday: 2, start: '12:00', end: '21:30' },
    { weekday: 3, start: '12:00', end: '21:30' },
    { weekday: 4, start: '12:00', end: '21:30' },
    { weekday: 5, start: '12:00', end: '22:00' },
    { weekday: 6, start: '10:00', end: '22:00' },
    { weekday: 7, start: '10:00', end: '20:00' },
  ],
  // The page draws each game as one drawer of the plan chest, in this order.
  services: [
    {
      name: 'The Cartographer’s Room',
      description: 'The full game, by lamplight. One hour in the study, with a bell to ring if you need us. Good for: a first visit',
      durationMinutes: 75,
      bufferAfterMinutes: 30,
      priceCents: 11000,
      priceFrom: false,
    },
    {
      name: 'Lights-On Game',
      description: 'The same room and the same hour with every light burning. Easier to read by. Not easier. Good for: anyone who doesn’t love the dark',
      durationMinutes: 75,
      bufferAfterMinutes: 30,
      priceCents: 9000,
      priceFrom: false,
    },
    {
      name: 'Family Game, with Hints',
      description: 'More time, kinder clues, and a nudge before anybody gets cross. Good for: children of about eight and up, and their adults',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 11000,
      priceFrom: false,
    },
    {
      name: 'Candlelight Game',
      description: 'We take the lamps away. The candles are battery ones. The dark is real. Good for: people who have done this before',
      durationMinutes: 75,
      bufferAfterMinutes: 30,
      priceCents: 12000,
      priceFrom: false,
    },
    {
      name: 'Team Game & Debrief',
      description: 'The game, then an unhurried talk about who found what and who wasn’t listened to. Good for: colleagues who can take a joke',
      durationMinutes: 120,
      bufferAfterMinutes: 30,
      priceCents: 19000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
