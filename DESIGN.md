# Design: Lamplight

The Cartographer's Room, a fictional escape room in Edinburgh's Old Town. One group books the whole room.

## The idea

The site is the room. A map maker has gone, her lamp is still lit, and the visitor is let in to look round. The first screen is her study in the dark; the pointer, a finger or the arrow keys carry a lamp across it. Her things have labels in her hand. By lamplight four of the labels begin in red ink, and those four letters open the brass lock on the plan chest. When it opens, every lamp comes up and her last map unrolls under the first screen.

The puzzle is a present, never a gate. Book, the price, the menu and every word can be reached with the lock shut, and "Show me the answer" is beside it. The first line, "Someone left the lamp on.", is answered at the end: "Come and put the lamp out." Point at that Book button and the lamp goes out.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Bottle | `#0e1f1c` | The panelling: header, story, visit, booking window |
| Night | `#070c0a` | Footer, the booking window's head |
| Wood | `#140b06` | The plan chest in the dark: foot of the first screen, prices |
| Lamplight | `#e5b45a` (`--accent`, the owner's colour) | Buttons, the thing that is happening now. Dark text on it: 9:1 |
| Parchment | `#e9dcbc` | Text on dark, and the ground of two whole sections |
| Sepia | `#2a1d12` | Her ink: text on parchment |
| Oxblood | `#7a2b22` | Her red ink: questions, the chosen answer, one initial. Never a button |

Two dark materials (green panelling, brown wood), one light one (paper). They change with the section, so the page is never one long dark screen.

## Type

- **Grenze Gotisch**, 400 to 700: headings, names, prices, labels, buttons. Between blackletter and roman: a hand that drew maps. Very large and tight in headings, never in capitals, never for paragraphs.
- **Crimson Pro**: everything that is read, 17 to 25 px.
- Its capital I looks like a D to many people. Do not begin a heading, a label or the story with "I" or "It".

## Composition

1. **First screen**: the study fills it, the words are painted on the empty panelling, the lock lies on the chest below the desk. On phones the room is wider than the screen and slides as the lamp crosses it.
2. **Her map** (`#map`): only after the lock is open.
3. **Games and prices**: the plan chest close up. Five drawers from edge to edge, each with its brass label holder and a pull that is the Book link. A drawer slides out over her papers under the pointer or the keyboard.
4. **The story**: one photograph across the page, her paper lying over its lower edge.
5. **How hard is it**: her barometer, larger than its column. Say who is coming and the needle reads Gentle, Fair, Knotty or Stormy, with advice and the game that fits.
6. **The hour**: black, one candle, five marks in the wax. It burns down as the page is scrolled.
7. **Straight answers**: "The door is never locked." and a photograph of the door, ajar.
8. **Book**, then **Visit**: the lamp and the hand; the wet close and the green door.

## The signature, exactly

- `src/lib/useLamp.ts`: two photographs of the same view, one dark and one lit, that match to the pixel. The lamp is a round, soft-edged window on the lit one. Only `transform` moves.
- Without a pointer nothing is lost: the desk lamp has its own pool of light, the rest of the room shows at about a sixth of its brightness, and the lamp starts on the orrery with the first red letter showing.
- Finger: a sideways drag carries the lamp, a swipe up or down scrolls the page. Keyboard: every label is a button that takes the lamp; the arrow keys carry it on.
- `src/lib/useLock.ts`: four wheels, each a real spin button. Drag, press the upper or lower half, type a letter, use the arrows. It answers some of the wrong words people try, and never says how close they are.
- The word is not written in the code. It is read from the first letters of the four red labels, so the owner changes the puzzle by changing labels.
- Screen readers hear every label, and which of them begin in red.

## Motion

The lamp follows with a little weight. The shackle and the needle overshoot once and settle. The drawer slides, the candle falls, the lamp goes out. Nothing loops and nothing fades up. With reduced motion the lamp jumps, the candle stands whole and all five marks are readable at once.

## Keep it this way

- Replace `room` and `room-dark` only as a pair from one tripod. If they do not match, the lamp shows a ghost.
- Keep the upper left of the room empty: the headline is painted there.
- No spoilers. The map section says that the map matters and stops.
- No success rate, no record times, no reviews. The page says why.
- Square corners. Shadows only under things that lie on something: the paper, the brass, the barometer.
- Never put Book behind the lock.

## Review rounds

1. **First screen.** The labels under the lantern and telescope collided with the introduction and the lock; the red letters were too small to notice; the last label lost a word on phones. The room was given its own height, the desk its own band, every label its own width, initials grew and the ink got redder. The clue now says to carry the lamp, because nobody was told.
2. **The page.** The capital I read as a D in the drop initial, the lock ("HINT"), two answers and a label: the story, the first word on the lock (now DARK) and those lines were rewritten. The needle lay over the word it pointed at: shorter needle, larger words, and the dial centred on the real pivot. The candle dish ran into the last mark. Seven answers left a hole: an eighth, about a party of seven, filled it with something people ask. Links stopped 88 px short of their section.
3. **The booking window.** The choices were dark on dark because the window's own stylesheet arrives later: they are now slips of her paper with red initials, the house game on a long one and four below it. The empty summary went from the first step. The chest is shown whole enough to understand on phones. "Good for A first visit" lost its capital.
4. **Edges.** 320, 360, 1024, 1536 × 730 and 1920 wide, reduced motion, long names, focus rings, finger-sized labels, and what shows behind the paper and brass if a picture fails to load.
5. **The reward, and tablets.** On a phone the opened map showed only its blank corner: the coast now comes first and her paper runs on under the words. At 768 wide the price heading broke into three lines, the Book button ran the whole width and the close took a whole screen: each got its own tablet layout.
6. **Keyboard.** The lamp's lit copy of the room covered the focus ring of the very label it was held to. The focused label now lies above the lamp, in its lit colours.
