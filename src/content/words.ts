/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the room',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the landlady',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'us',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the time in Edinburgh',
  /** One booking, singular and plural, and with its article. */
  booking: 'game',
  bookings: 'games',
  aBooking: 'a game',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Game', title: 'Choose your game' },
    time: { label: 'Day and time', title: 'When will you come?' },
    details: { label: 'Your name', title: 'Who should we expect?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price for the room',
  /** Said under a price that is not free. */
  payNote: 'Two to six people, one price. Paid when you arrive, not online.',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, agreed with you before you come',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: 'One name for the whole group. We ask for it at the door.',
  phoneHint: 'Only used if we need to reach you about this game.',
  notesLabel: 'Anything to tell the landlady?',
  notesHint: 'How many of you, for example, or whose birthday it is. Please leave out card details and anything private.',

  /** Buttons. */
  confirmButton: 'Confirm our game',
  requestButton: 'Send my request',
  againButton: 'Book another game',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while we check the diary',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the landlady',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(_serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  return 'Come ten minutes early and hang your coats up. Look for the green door with the lamp over it. Bring your glasses if you read with them.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'full',
  picker: 'cards',
};
