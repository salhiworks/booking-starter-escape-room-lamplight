import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to put them in lamplight.';
const RED = 'Its first letter is written in red and is one letter of the lock’s word, so changing it changes the answer.';
const PAIR = 'The two pictures must be the same view from the same spot, one with the lights on and one without.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'The Cartographer’s Room', maxLength: 28, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Lamp colour', help: 'Buttons and highlights. Text on it is chosen for you.', default: '#e5b45a' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The dark study, and the lamp the visitor carries round it.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: `Four to six words, on the wall. ${EMPHASIS}`, default: 'Someone left the lamp on.', maxLength: 80, required: true },
        {
          type: 'longText',
          id: 'hero.intro',
          label: 'Introduction',
          default: 'An escape room in the Old Town of Edinburgh. One group at a time, two to six of you, and one hour to work out where she went.',
          maxLength: 220,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book the room', maxLength: 24, required: true },
        {
          type: 'image',
          id: 'hero.dark',
          label: 'The room in the dark',
          help: PAIR,
          default: { src: '/photos/room-dark-1500.webp', alt: 'A panelled study at night with the lights off: a brass orrery, a lantern, a sextant, a telescope and shelves of rolled charts above a long plan chest. Only a green desk lamp is lit.', width: 1500, height: 848 },
          aspectRatio: 1.77,
        },
        {
          type: 'image',
          id: 'hero.lit',
          label: 'The same room, lit',
          help: `Seen wherever the lamp is held. ${PAIR}`,
          default: { src: '/photos/room-1500.webp', alt: 'The same study with every lamp lit.', width: 1500, height: 848 },
          aspectRatio: 1.77,
        },
      ],
    },
    {
      id: 'lock',
      label: 'The lock',
      description: 'The four-letter lock on the first screen. Its word is made of the first letters of the four labels in red ink, left to right.',
      fields: [
        { type: 'longText', id: 'lock.clue', label: 'The clue', default: 'Carry the lamp round the room. Four of her labels begin in red ink. Read them left to right.', maxLength: 140, required: true },
        { type: 'text', id: 'lock.solved', label: 'When it opens', default: 'Lost. Not any more.', maxLength: 50, required: true },
        { type: 'text', id: 'label.lantern', label: 'Label on the lantern (red)', help: RED, default: 'Lantern. Do not borrow.', maxLength: 34, required: true },
        { type: 'text', id: 'label.orrery', label: 'Label on the orrery (red)', help: RED, default: 'Orrery. Runs four minutes slow.', maxLength: 34, required: true },
        { type: 'text', id: 'label.sextant', label: 'Label on the sextant (red)', help: RED, default: 'Sextant. Older than me.', maxLength: 34, required: true },
        { type: 'text', id: 'label.telescope', label: 'Label on the telescope (red)', help: RED, default: 'Telescope. Neighbours wave back.', maxLength: 34, required: true },
        { type: 'text', id: 'label.charts', label: 'Label on the charts', default: 'Coasts. Do not unroll.', maxLength: 34 },
        { type: 'text', id: 'label.lamp', label: 'Label by the desk lamp', default: 'Put this out when you leave.', maxLength: 34 },
        { type: 'text', id: 'label.tea', label: 'Label by the tea cup', default: 'Tea. Not ink.', maxLength: 34 },
        { type: 'text', id: 'label.globe', label: 'Label under the globe', default: 'The world, roughly.', maxLength: 34 },
        { type: 'text', id: 'label.chest', label: 'Label under the chest', default: 'No.', maxLength: 34 },
        { type: 'text', id: 'label.barometer', label: 'Label under the barometer', default: 'Always says rain.', maxLength: 34 },
        { type: 'text', id: 'label.bell', label: 'Label under the bell', default: 'For the landlady only.', maxLength: 34 },
      ],
    },
    {
      id: 'map',
      label: 'Her last map',
      description: 'The reward: this part appears only for visitors who open the lock.',
      fields: [
        { type: 'text', id: 'map.title', label: 'Heading', help: EMPHASIS, default: 'So this is where the coast went.', maxLength: 70, required: true },
        {
          type: 'longText',
          id: 'map.text',
          label: 'Text',
          default: 'Her last map. It is in no atlas and she never wrote down where it is. It hangs in the room, and yes, it matters. We won’t say how.',
          maxLength: 260,
        },
        {
          type: 'image',
          id: 'map.photo',
          label: 'Picture',
          help: 'A wide picture with empty space on its left half.',
          default: { src: '/photos/map-1200.webp', alt: 'A hand-drawn chart of a broken coast with many small islands, a red compass rose and one sea serpent, folded and stained.', width: 1200, height: 679 },
          aspectRatio: 1.77,
        },
      ],
    },
    {
      id: 'games',
      label: 'Games and prices',
      description: 'The heading above the drawers. The games themselves are on the Services page of the dashboard: each one is a drawer.',
      fields: [
        { type: 'text', id: 'games.title', label: 'Heading', help: EMPHASIS, default: 'The price is for the room.', maxLength: 60, required: true },
        { type: 'longText', id: 'games.intro', label: 'Text', default: 'Bring two people or bring six. It costs the same, and nobody you don’t know will be in there with you.', maxLength: 200 },
      ],
    },
    {
      id: 'story',
      label: 'The story',
      description: 'The story of the room, on her paper. Give nothing away.',
      fields: [
        { type: 'text', id: 'story.title', label: 'Heading', help: EMPHASIS, default: 'The landlady has given you an hour.', maxLength: 60, required: true },
        {
          type: 'longText',
          id: 'story.text',
          label: 'Text on the paper',
          help: 'About ninety words. An empty line starts a new paragraph.',
          default:
            'Miss Garrow drew maps for a living and never left a lamp burning in her life. Oil costs money. So when her landlady saw a light under the study door on Tuesday, and again on Wednesday, she knew something was wrong.\n\nThe tea was cold in the cup. The coat was on its hook. On the plan chest lay a map of a coast that is in no atlas, finished except for one thing. It doesn’t say where.\n\nThe landlady will let you look round before she calls somebody official.',
          maxLength: 720,
          rows: 9,
          required: true,
        },
        {
          type: 'image',
          id: 'story.photo',
          label: 'Picture',
          default: { src: '/photos/hands-1300.webp', alt: 'Four people lean over a coastal chart under a green lamp. One points, one holds brass dividers, one a magnifying glass.', width: 1300, height: 731 },
          aspectRatio: 1.77,
        },
      ],
    },
    {
      id: 'level',
      label: 'How hard is it?',
      description: 'The barometer. The visitor says who is coming and the needle moves.',
      fields: [
        { type: 'text', id: 'level.title', label: 'Heading', help: EMPHASIS, default: 'How hard is it? Who’s coming?', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'level.groups',
          label: 'Who might be coming',
          itemLabel: 'Group',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'who', label: 'Who', default: '', maxLength: 40, required: true },
            { type: 'text', id: 'reading', label: 'The needle', help: 'One of: Gentle, Fair, Knotty, Stormy.', default: 'Fair', maxLength: 10, required: true },
            { type: 'longText', id: 'advice', label: 'Honest advice', default: '', maxLength: 240, required: true },
            { type: 'text', id: 'game', label: 'Suggested game', help: 'Words from the game’s name, or leave empty.', default: '', maxLength: 60 },
          ],
          default: [
            { who: 'Our first room', reading: 'Knotty', advice: 'You will spend ten minutes on something that turns out to be a hat stand. Everybody does. Talk out loud, and ring the bell sooner than your pride would like.', game: 'The Cartographer’s Room' },
            { who: 'We’ve played a few', reading: 'Fair', advice: 'You know to look under things. Good. She knew people like you would come, so look twice.', game: 'The Cartographer’s Room' },
            { who: 'There are children with us', reading: 'Gentle', advice: 'More time and kinder clues, and we step in before anybody gets cross. The children usually find the thing first.', game: 'Family Game' },
            { who: 'A work outing', reading: 'Fair', advice: 'The room is the easy part. The talk afterwards is where you learn who had the answer and wasn’t listened to.', game: 'Team Game' },
            { who: 'We do this every weekend', reading: 'Stormy', advice: 'Then take it by candlelight. Same room, same hour, a good deal less to see by. You did ask.', game: 'Candlelight Game' },
          ],
        },
        { type: 'longText', id: 'level.note', label: 'Small print', default: 'We don’t quote an escape rate. It would only tell you about other people.', maxLength: 140 },
      ],
    },
    {
      id: 'hour',
      label: 'The hour',
      description: 'The candle that burns down as the page is scrolled.',
      fields: [
        { type: 'text', id: 'hour.title', label: 'Heading', help: EMPHASIS, default: 'The hour is one candle long.', maxLength: 60, required: true },
        { type: 'longText', id: 'hour.text', label: 'Text', default: 'It is lit when the door closes. The rest of your booking is for coats, the briefing, and being shown what you missed.', maxLength: 200 },
        {
          type: 'list',
          id: 'hour.marks',
          label: 'Marks on the candle',
          itemLabel: 'Mark',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'when', label: 'When', default: '', maxLength: 30, required: true },
            { type: 'longText', id: 'what', label: 'What happens', default: '', maxLength: 130, required: true },
          ],
          default: [
            { when: 'The door closes', what: 'Nobody speaks. Then everybody does.' },
            { when: 'A quarter gone', what: 'Somebody takes charge. It is rarely the loud one.' },
            { when: 'Halfway', what: 'You are all certain. You are certain of different things.' },
            { when: 'A quarter left', what: 'You start listening to each other. It helps.' },
            { when: 'The wick', what: 'Solved or not, we come in and show you what you walked past.' },
          ],
        },
      ],
    },
    {
      id: 'answers',
      label: 'Questions',
      description: 'What people ask before they book.',
      fields: [
        { type: 'text', id: 'answers.title', label: 'Heading', help: EMPHASIS, default: 'The door is never locked.', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'answers.items',
          label: 'Questions and answers',
          itemLabel: 'Question',
          maxItems: 10,
          fields: [
            { type: 'text', id: 'q', label: 'Question', default: '', maxLength: 60, required: true },
            { type: 'longText', id: 'a', label: 'Answer', default: '', maxLength: 260, required: true },
          ],
          default: [
            { q: 'So we can walk out?', a: 'Whenever you like. Stand in the corridor, breathe, come back in. The candle keeps burning, that’s all.' },
            { q: 'Will it scare us?', a: 'No. Nothing jumps, nobody grabs you, there is no blood. It is a quiet room and a woman who isn’t in it.' },
            { q: 'How dark? How cramped?', a: 'Dim, with lamps to carry. One room, and nobody crawls through anything. The Lights-On Game keeps every light burning.' },
            { q: 'How old do you have to be?', a: 'About eight to enjoy it. Under sixteens play with an adult in the room.' },
            { q: 'Are there stairs?', a: 'One flight, and no lift. Ring us before you book if that could be a problem and we will tell you exactly what is there.' },
            { q: 'What if there are seven of us?', a: 'Six is as many as the study holds. Ring us and we will look for two times, one after the other.' },
            { q: 'What if we’re stuck?', a: 'Ring the ship’s bell. We send a nudge, never the answer.' },
            { q: 'What if we’re late?', a: 'Ring us. We do what we can, but another group has the room after you.' },
          ],
        },
        {
          type: 'image',
          id: 'answers.photo',
          label: 'Picture',
          default: { src: '/photos/door-800.webp', alt: 'A green panelled corridor. The study door stands ajar and lamplight falls across the floorboards; a coat and a red scarf hang on the hooks.', width: 800, height: 1067 },
          aspectRatio: 0.75,
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Come and put the lamp out.', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Choose a game and a time, and the room is yours: two people or six, one price.', maxLength: 200 },
        {
          type: 'image',
          id: 'book.lit',
          label: 'Picture, lamp on',
          help: PAIR,
          default: { src: '/photos/put-out-1300.webp', alt: 'A hand reaches for the pull chain of a green desk lamp. A rolled chart and a tea cup stand on the chest beside it.', width: 1300, height: 735 },
          aspectRatio: 1.77,
        },
        {
          type: 'image',
          id: 'book.dark',
          label: 'Picture, lamp off',
          help: `Seen while the button is pointed at or pressed. ${PAIR}`,
          default: { src: '/photos/put-out-dark-1300.webp', alt: 'The same lamp, put out.', width: 1300, height: 735 },
          aspectRatio: 1.77,
        },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Look for the lamp over the door.', maxLength: 60, required: true },
        {
          type: 'longText',
          id: 'visit.note',
          label: 'Finding us',
          default: 'It is a green door halfway down the close. The setts are uneven and shine when it rains, so wear shoes with some grip. Come ten minutes early for coats.',
          maxLength: 320,
        },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Picture',
          default: { src: '/photos/close-800.webp', alt: 'A narrow stone close in the Old Town at dusk, wet underfoot. A lantern burns over a green door.', width: 800, height: 1067 },
          aspectRatio: 0.75,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Please put things back where you found them.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'The Cartographer’s Room · Escape Room, Edinburgh Old Town', maxLength: 70, required: true },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Description',
          default: 'A lamplit escape room in Edinburgh’s Old Town for one group at a time, two to six people, one price for the room. See the games and book a time online.',
          maxLength: 170,
          required: true,
        },
      ],
    },
  ],
});
