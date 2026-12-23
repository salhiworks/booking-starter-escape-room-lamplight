# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this escape room website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. Europe/London>
Spelling and currency: <e.g. en-GB, GBP>
What your room is about, in a few words: <e.g. a lighthouse keeper's kitchen on the night of a storm>
How many people one booking allows: <e.g. two to six>
How long the game itself lasts: <e.g. sixty minutes, plus fifteen for coats and the briefing>
Stairs, light, space and ages, honestly: <e.g. ground floor, step-free, dim, from age ten>
How people find the door: <e.g. the blue door behind the bakery>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button
   - The lock: the clue, when it opens, label on the lantern (red), label on the orrery (red), label on the sextant (red), label on the telescope (red), label on the charts, label by the desk lamp, label by the tea cup, label under the globe, label under the chest, label under the barometer, label under the bell
   - Her last map: heading, text
   - Games and prices: heading, text
   - The story: heading, text on the paper
   - How hard is it?: heading, who might be coming, small print
   - The hour: heading, text, marks on the candle
   - Questions: heading, questions and answers
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page gives no success rate, no record times, no reviews and no awards, and it makes no safety promise. If your room must display a licence, an age limit, a fire notice or insurance details, add them in your own words.
- “The door is never locked” is a statement about your building. Keep it only if it is true for yours.
- The answers about stairs, light, space and age describe an imaginary room. Replace every one of them with your own before you publish.
- Every price is for the group, paid on arrival. The page never suggests paying online or paying per person.
- The puzzle on the website is not one of the puzzles in the room, and the page gives nothing away about those.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Every service is one drawer, in the order of the dashboard, with its name in the brass holder. After five drawers the wood repeats. The barometer suggests a game by words from its name (Website → How hard is it? → Suggested game); if no service matches, the advice is shown without a link. A line starting with “Good for:” in the description gets its own line.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- To change the puzzle, change the four labels marked red in the Website tab. Their first letters, from left to right, are the word on the lock. Any four letters work.
- Rewrite the straight answers first. They are promises about your building.
- Replace the two room photographs together: one tripod, one framing, first with only the desk lamp lit, then with everything lit. Keep the upper left empty for the headline. The places of the labels are fractions of the picture, in `src/components/Room.tsx`.
- The drawers, brass, paper, barometer, candle and lock are part of the design. The chest shown after a booking is named in `src/styles/site.css`, at the end.
- What the lock answers when people try a wrong word is in `src/content/lock.ts`.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
