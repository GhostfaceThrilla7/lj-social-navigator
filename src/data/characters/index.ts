// =============================================================================
// Characters — All 12 characters in LJ Social Navigator
// Full data including profile card fields, personality, teaches, unlock notes
// Appearance: racially ambiguous, warm middle-range skin tones
// Blake and Trevor look just as warm and approachable as friendly characters
// =============================================================================

import type { Character, CharacterImages, EmotionType } from '@/types'

// ---------------------------------------------------------------------------
// Image path helpers
// ---------------------------------------------------------------------------

const EMOTIONS: EmotionType[] = ['happy', 'nervous', 'confused', 'sad', 'frustrated', 'confident']

/** Build CharacterImages for a character whose sprites are in /images/characters/<folder>/ */
function charImages(folder: string): CharacterImages {
  const base = `/images/characters/${folder}`
  return {
    neutralFull: `${base}/${folder}-neutral-full.png`,
    emotions: Object.fromEntries(
      EMOTIONS.map((e) => [e, `${base}/${folder}-${e}-waist.png`])
    ) as Record<EmotionType, string>,
  }
}

/** LJ has full-body emotion sprites instead of a neutral-full + waist-ups */
function ljImages(): CharacterImages {
  const base = '/images/characters/lj'
  return {
    neutralFull: `${base}/lj-happy-full.png`,
    emotions: Object.fromEntries(
      EMOTIONS.map((e) => [e, `${base}/lj-${e}-waist.png`])
    ) as Record<EmotionType, string>,
  }
}

export const CHARACTERS: Record<string, Character> = {
  lj: {
    id: 'lj',
    name: 'LJ',
    description: 'Curious, thoughtful boy learning social skills. Our main character.',
    role: 'protagonist',
    emoji: '🧒',
    colorScheme: 'bg-blue-50 border-orange-300',
    personality: 'Curious, thoughtful, and still figuring out how people work — just like everyone.',
    teaches: 'That learning takes courage, and getting it wrong is part of getting it right.',
    appearsInLevels: [1, 2, 3],
    gender: 'boy',
    profileUnlockNote: "LJ is the heart of every adventure. Every choice you make for him shapes who he becomes.",
    images: ljImages(),
  },

  aj: {
    id: 'aj',
    name: 'AJ',
    description: 'The youngest kid around — 5 years old, endlessly curious, and somehow the best-dressed person in any room.',
    role: 'friendly',
    emoji: '✨',
    colorScheme: 'bg-orange-50 border-white',
    personality: 'Wide-eyed, genuine, and effortlessly stylish — AJ has not yet learned to pretend things do not matter when they do.',
    teaches: 'That curiosity is a strength, and that the smallest person in the room is often paying the most attention.',
    appearsInLevels: [1, 2],
    gender: 'boy',
    profileUnlockNote: "AJ is 5 years old and already has better style than everyone else. More importantly — AJ notices everything.",
    images: charImages('aj'),
  },

  kelly: {
    id: 'kelly',
    name: 'Kelly',
    description: 'Friendly and inclusive. Often the new kid who becomes a good friend.',
    role: 'friendly',
    emoji: '😊',
    colorScheme: 'bg-green-50 border-green-200',
    personality: 'Open, a little shy at first, and genuinely happy to make a new friend.',
    teaches: 'That being new somewhere is hard — and one hello can change everything.',
    appearsInLevels: [1, 2, 3],
    gender: 'girl',
    profileUnlockNote: "Kelly shows up early in LJ's story and stays. Some friendships start with one simple moment.",
    images: charImages('kelly'),
  },

  mia: {
    id: 'mia',
    name: 'Mia',
    description: 'Shy and kind. Often needs encouragement. Warm when she opens up.',
    role: 'friendly',
    emoji: '🌸',
    colorScheme: 'bg-purple-50 border-pink-200',
    personality: 'Quiet on the outside, but warm and thoughtful once she feels safe.',
    teaches: "That kindness doesn't have to be loud — sometimes just showing up is enough.",
    appearsInLevels: [1, 2],
    gender: 'girl',
    profileUnlockNote: "Mia doesn't ask for much. She just notices who bothers to notice her.",
    images: charImages('mia'),
  },

  leo: {
    id: 'leo',
    name: 'Leo',
    description: 'Funny and energetic. Sometimes crosses boundaries without realizing it.',
    role: 'neutral',
    emoji: '😄',
    colorScheme: 'bg-red-50 border-yellow-300',
    personality: "Big energy, big laugh, and genuinely doesn't realize when he's pushed too far.",
    teaches: `That funny people can still pressure others without meaning to — and that "just joking" does not erase the pressure.`,
    appearsInLevels: [2],
    gender: 'boy',
    profileUnlockNote: "Leo means well. He just doesn't always read the room — and LJ has to decide what to do with that.",
    images: charImages('leo'),
  },

  ava: {
    id: 'ava',
    name: 'Ava',
    description: 'Confident and direct. Models healthy communication.',
    role: 'friendly',
    emoji: '💪',
    colorScheme: 'bg-violet-50 border-violet-300',
    personality: "Self-assured without being unkind — she says what she means and means what she says.",
    teaches: "That confidence and kindness aren't opposites, and that a clear 'no' is a complete sentence.",
    appearsInLevels: [2, 3],
    gender: 'girl',
    profileUnlockNote: "Ava shows LJ what healthy communication looks like. She's direct, fair, and easy to trust.",
    images: charImages('ava'),
  },

  blake: {
    id: 'blake',
    name: 'Blake',
    description: 'Uses social pressure and trades to get what he wants. Warm appearance, calculated behavior.',
    role: 'antagonist',
    emoji: '😏',
    colorScheme: 'bg-emerald-50 border-amber-300',
    personality: 'Charming and social — and uses that charm to get what he wants from others.',
    teaches: 'How to recognize manipulation patterns: false trades, friendship tests, and offers that come with invisible strings.',
    appearsInLevels: [3],
    gender: 'boy',
    profileUnlockNote: "Blake is harder to read than Trevor. The pressure is quieter — which makes it harder to name and easier to miss.",
    images: charImages('blake'),
  },

  trevor: {
    id: 'trevor',
    name: 'Trevor',
    description: 'Intimidates and excludes others. Needs an audience to feel powerful.',
    role: 'antagonist',
    emoji: '😤',
    colorScheme: 'bg-gray-100 border-red-300',
    personality: 'Loud and dominating — but his behavior only works when people are watching.',
    teaches: 'That bullying needs an audience. Remove the audience, and the power disappears.',
    appearsInLevels: [3],
    gender: 'boy',
    profileUnlockNote: "Trevor is the hardest challenge LJ faces. Understanding why he acts the way he does is how LJ learns to respond.",
    images: charImages('trevor'),
  },

  sam: {
    id: 'sam',
    name: 'Sam',
    description: "Loyal and supportive. LJ's closest friend.",
    role: 'friendly',
    emoji: '🤝',
    colorScheme: 'bg-amber-50 border-amber-300',
    personality: "Steady, loyal, and the kind of friend who follows your lead when you do the right thing.",
    teaches: "That a good friend doesn't need to be asked twice — they just show up.",
    appearsInLevels: [1, 2, 3],
    gender: 'boy',
    profileUnlockNote: "Sam is always nearby. When LJ acts with courage, Sam is usually the first to follow.",
    images: charImages('sam'),
  },

  riley: {
    id: 'riley',
    name: 'Riley',
    description: 'Often misreads situations. Well-meaning but prone to mistakes.',
    role: 'neutral',
    emoji: '🤔',
    colorScheme: 'bg-teal-50 border-yellow-300',
    personality: 'Eager and well-meaning, but frequently gets the wrong end of the stick.',
    teaches: 'That clearing up a misunderstanding matters — and how you do it matters just as much.',
    appearsInLevels: [1, 2],
    gender: 'girl',
    profileUnlockNote: "Riley doesn't try to cause problems. They just happen anyway — which is its own kind of challenge.",
    images: charImages('riley'),
  },

  'ms-brookes': {
    id: 'ms-brookes',
    name: 'Ms. Brookes',
    description: 'The teacher. Fair, perceptive, and trustworthy.',
    role: 'adult',
    emoji: '🍎',
    colorScheme: 'bg-blue-50 border-blue-300',
    personality: 'Calm, fair, and the kind of adult who actually pays attention.',
    teaches: 'That trusted adults are worth trusting — and that honesty with them usually goes better than expected.',
    appearsInLevels: [1, 2, 3],
    gender: 'woman',
    profileUnlockNote: "Ms. Brookes doesn't appear often, but when she does, she matters. She's the adult LJ can actually count on.",
    images: charImages('brookes'),
  },

  narrator: {
    id: 'narrator',
    name: 'Narrator',
    description: 'Calm, supportive guide. Never judges. Speaks only at key moments.',
    role: 'narrator',
    emoji: '🌟',
    colorScheme: 'bg-stone-50 border-stone-200',
    personality: "Warm, quiet, never in a hurry — and always on LJ's side.",
    teaches: 'Nothing directly. Just helps LJ see what happened a little more clearly.',
    appearsInLevels: [1, 2, 3],
    profileUnlockNote: "The Narrator is always there, even when you don't notice. Not to judge — just to help things make sense.",
  },
}

// ---------------------------------------------------------------------------
// Lookup utilities
// ---------------------------------------------------------------------------

export function getCharacterById(id: string): Character | undefined {
  return CHARACTERS[id]
}

export function getCharactersByRole(role: Character['role']): Character[] {
  return Object.values(CHARACTERS).filter((c) => c.role === role)
}

export function getFriendlyCharacters(): Character[] {
  return Object.values(CHARACTERS).filter((c) =>
    c.role === 'friendly' || c.role === 'protagonist'
  )
}

export function getAntagonistCharacters(): Character[] {
  return Object.values(CHARACTERS).filter((c) => c.role === 'antagonist')
}

export function getCharactersForLevel(level: 1 | 2 | 3): Character[] {
  return Object.values(CHARACTERS).filter((c) => c.appearsInLevels.includes(level))
}

export function getPlayableCharacters(): Character[] {
  return Object.values(CHARACTERS).filter((c) => c.role !== 'narrator')
}
