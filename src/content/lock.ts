/**
 * The letter lock on the first screen. Its word is never typed here: it is read from the first letters of the
 * four labels in red ink (src/content/site.ts, "The lock"), so the owner can change the puzzle in the dashboard.
 */

/** Ten letters on each wheel. If the word needs a letter a wheel lacks, `wheelsFor` puts it there. */
const WHEELS = ['LODENHMRWS', 'OAPXEIURHN', 'SEMIORATLN', 'TNPREKSDHM'] as const;

/** Where the wheels stand when the page opens: any four letters that are on them. */
export const START = 'DARK';

/** Words people try. The lock answers; it never says how close they are. */
export const REPLIES: Readonly<Record<string, string>> = {
  OPEN: 'It’s a lock. It has heard that one.',
  HELP: 'Try the label on the lantern. Hold the lamp to it.',
  EXIT: 'Already? You’ve only just come in.',
  LAMP: 'You’re holding it.',
  DOOR: 'Behind you. Also not the answer.',
  ROOM: 'You’re standing in it.',
  EAST: 'A direction. Not the word.',
  WEST: 'A direction. Not the word.',
  HERE: 'If only she’d written that down.',
  LATE: 'It is. That’s not the word either.',
};

/** The first letter of a label, as it stands on a wheel. */
export const initial = (label: string): string =>
  (label.normalize('NFD').match(/\p{L}/u)?.[0] ?? '').toUpperCase();

/** The four wheels for this word, each a list of ten letters that contains the word's own. */
export function wheelsFor(word: readonly string[]): string[][] {
  return WHEELS.map((letters, i) => {
    const wheel = [...letters];
    const wanted = word[i];
    if (wanted && !wheel.includes(wanted)) wheel[6] = wanted;
    return wheel;
  });
}
