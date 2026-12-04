// Mirror Pairs data: 37 word pairs, 74 clues, 6 chapters.
// Every pair is two real English words: read the first one backwards
// and you get the second one. LIVE read backwards is EVIL.
// Each pair carries one clue per side, written for this game.

export const CHAPTERS = [
  {
    name: "First Reflection",
    tagline: "Three letters, turned around",
    pairs: [
      { a: "WAS", clueA: "It used to be, in the past tense", b: "SAW", clueB: "Tool with teeth that cuts wood" },
      { a: "PAT", clueA: "A gentle tap of the hand", b: "TAP", clueB: "Turn it on and water flows" },
      { a: "LAP", clueA: "One full circuit of the track", b: "PAL", clueB: "A close friend, informally" },
      { a: "NET", clueA: "Mesh that catches fish or goals", b: "TEN", clueB: "Fingers on two hands, counted" },
      { a: "TOP", clueA: "The highest point of the hill", b: "POT", clueB: "Deep pan for boiling soup" },
      { a: "GOD", clueA: "Deity worshipped in a temple", b: "DOG", clueB: "Loyal pet that barks and fetches" },
    ],
  },
  {
    name: "Turn Around",
    tagline: "Four letters flip their meaning",
    pairs: [
      { a: "LIVE", clueA: "To be alive; broadcast as it happens", b: "EVIL", clueB: "Wicked, the opposite of good" },
      { a: "STOP", clueA: "Red octagon sign at the corner", b: "POTS", clueB: "Several pans on the stove" },
      { a: "PART", clueA: "One piece of a larger whole", b: "TRAP", clueB: "Device set to catch a mouse" },
      { a: "FLOW", clueA: "How a river moves downstream", b: "WOLF", clueB: "Wild cousin of the dog that howls" },
      { a: "LOOP", clueA: "A circle of string or code", b: "POOL", clueB: "Where swimmers do their laps" },
      { a: "STEP", clueA: "One stair, or one pace forward", b: "PETS", clueB: "Animals kept at home for company" },
    ],
  },
  {
    name: "Double Vision",
    tagline: "Same letters, opposite direction",
    pairs: [
      { a: "STAR", clueA: "It twinkles in the night sky", b: "RATS", clueB: "Rodents that scurry in alleys" },
      { a: "MOOD", clueA: "The feeling you wake up in", b: "DOOM", clueB: "A grim and certain fate" },
      { a: "SNIP", clueA: "One small cut with scissors", b: "PINS", clueB: "Sharp points that hold fabric" },
      { a: "SNAP", clueA: "Break with a sharp crack", b: "PANS", clueB: "Flat cookware for frying eggs" },
      { a: "SPAN", clueA: "Distance from wingtip to wingtip", b: "NAPS", clueB: "Short sleeps in the afternoon" },
      { a: "DIAL", clueA: "Call a number on the phone", b: "LAID", clueB: "Put down flat, in the past tense" },
    ],
  },
  {
    name: "Longer Mirrors",
    tagline: "Five letters, still perfectly reversed",
    pairs: [
      { a: "SMART", clueA: "Quick-witted and clever", b: "TRAMS", clueB: "Streetcars running on city rails" },
      { a: "STRAP", clueA: "Band that holds a bag on your shoulder", b: "PARTS", clueB: "Pieces that make up a machine" },
      { a: "SLEEP", clueA: "What you do all night in bed", b: "PEELS", clueB: "Strips the skin off a banana" },
      { a: "LAGER", clueA: "Pale beer served cold in a glass", b: "REGAL", clueB: "Fit for a king or queen" },
      { a: "LEPER", clueA: "Person shunned for a skin disease", b: "REPEL", clueB: "Drive back, push away" },
      { a: "STRAW", clueA: "Tube you sip a drink through", b: "WARTS", clueB: "Small rough bumps on skin" },
    ],
  },
  {
    name: "Deep Water",
    tagline: "Boats, tides and quiet reversals",
    pairs: [
      { a: "SLOOP", clueA: "Small sailboat with one mast", b: "POOLS", clueB: "Swimming spots, more than one" },
      { a: "SPOOL", clueA: "Cylinder wound with thread", b: "LOOPS", clueB: "Circles of rope or ribbon" },
      { a: "EDIT", clueA: "Fix the draft before publishing", b: "TIDE", clueB: "Sea level rising and falling" },
      { a: "DEER", clueA: "Forest animal with antlers", b: "REED", clueB: "Tall grass at the water's edge" },
      { a: "KEEP", clueA: "Hold on to, do not give away", b: "PEEK", clueB: "Sneak a quick look" },
      { a: "TOOL", clueA: "Hammer, wrench or screwdriver", b: "LOOT", clueB: "Treasure a pirate buries" },
    ],
  },
  {
    name: "The Grand Mirror",
    tagline: "The longest flips in the game",
    pairs: [
      { a: "STRESSED", clueA: "Tense, anxious, under pressure", b: "DESSERTS", clueB: "Sweet courses after dinner" },
      { a: "DRAWER", clueA: "Sliding box in a desk or dresser", b: "REWARD", clueB: "Prize given for good work" },
      { a: "DIAPER", clueA: "What a baby wears instead of pants", b: "REPAID", clueB: "Paid back the money owed" },
      { a: "DELIVER", clueA: "Bring the parcel to the door", b: "REVILED", clueB: "Hated and spoken against" },
      { a: "GATEMAN", clueA: "Guard who watches the entrance", b: "NAMETAG", clueB: "Label that says who you are" },
      { a: "EMIT", clueA: "Send out light, heat or sound", b: "TIME", clueB: "What clocks measure all day" },
      { a: "BRAG", clueA: "Boast loudly about yourself", b: "GARB", clueB: "Clothing, especially a uniform" },
    ],
  },
];

export const TOTAL_PAIRS = CHAPTERS.reduce((sum, chapter) => sum + chapter.pairs.length, 0);
export const TOTAL_CLUES = TOTAL_PAIRS * 2;
