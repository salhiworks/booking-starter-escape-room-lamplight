/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#games', label: 'Games and prices' },
  { href: '#story', label: 'The story', header: false },
  { href: '#level', label: 'How hard is it?' },
  { href: '#hour', label: 'The hour', header: false },
  { href: '#answers', label: 'Questions' },
  { href: '#visit', label: 'Find us' },
];
