export type EnergyType = "planner" | "firefighter" | "freespirit" | "rock"

export interface TypeInfo {
  id: EnergyType
  name: string
  tagline: string
  emoji: string
  /** hex used by the canvas badge (light, vivid) */
  hex: string
  /** darker hex for gradients/text on the badge */
  hexDark: string
  description: string
  strengths: string[]
  watchOut: string
  shareLine: string
}

export const TYPES: Record<EnergyType, TypeInfo> = {
  planner: {
    id: "planner",
    name: "The Planner",
    tagline: "Three steps ahead, always",
    emoji: "🗓️",
    hex: "#4a80e6",
    hexDark: "#2a5bc4",
    description:
      "You don't wing it — you have a plan, a backup plan, and a color for each one. Order isn't boring to you; it's freedom. When everyone else is scrambling, you're the one quietly holding the spreadsheet that saves the day. You find genuine peace in a checked-off list.",
    strengths: ["Sees problems before they happen", "Wildly dependable", "Turns chaos into a to-do list"],
    watchOut: "Not every moment needs an agenda — sometimes the plan is to have no plan.",
    shareLine:
      "Turns out I'm The Planner 🗓️ — three steps ahead before you even finish the question.",
  },
  firefighter: {
    id: "firefighter",
    name: "The Firefighter",
    tagline: "Calm in the chaos",
    emoji: "🔥",
    hex: "#f0663c",
    hexDark: "#c9451f",
    description:
      "When things go sideways, you don't panic — you switch on. Deadlines, emergencies, last-minute disasters? That's your natural habitat. You handle chaos you didn't even start, and somehow make it look effortless. People call you when everything's on fire, because you're the one who grabs the hose.",
    strengths: ["Thrives under pressure", "Fast, decisive, unshakeable", "The person everyone calls in a crisis"],
    watchOut: "You don't always need an emergency to feel alive — rest counts too.",
    shareLine:
      "Turns out I'm The Firefighter 🔥 — always handling chaos I didn't start.",
  },
  freespirit: {
    id: "freespirit",
    name: "The Free Spirit",
    tagline: "Go with the flow",
    emoji: "🎈",
    hex: "#e857a0",
    hexDark: "#c22e7a",
    description:
      "Plans? Cute. You'd rather see where the day takes you. You're spontaneous, curious, and allergic to routine — the friend who turns a normal afternoon into an adventure. Life's too short to overthink it, and honestly, your best stories all started with 'I wasn't supposed to be there.'",
    strengths: ["Endlessly adaptable", "Fun to be around", "Finds joy in the unexpected"],
    watchOut: "A little structure won't cage you — it'll actually give you more room to roam.",
    shareLine:
      "Turns out I'm The Free Spirit 🎈 — my only plan is to have no plan.",
  },
  rock: {
    id: "rock",
    name: "The Steady Rock",
    tagline: "Unbothered. Grounded. Reliable.",
    emoji: "🪨",
    hex: "#33a06f",
    hexDark: "#1f7e52",
    description:
      "While everyone else spirals, you stay steady. You don't rush, you don't panic, and you rarely lose your cool. People lean on you because you're the calm in their storm — the one who says 'we'll figure it out' and actually means it. Slow and steady isn't a weakness; it's your superpower.",
    strengths: ["Impossible to rattle", "The emotional anchor of any group", "Steady, patient, and warm"],
    watchOut: "Staying calm is great — just don't forget your own needs while holding everyone up.",
    shareLine:
      "Turns out I'm The Steady Rock 🪨 — the calm while everyone else spirals.",
  },
}

export interface QuizOption {
  text: string
  type: EnergyType
}

export interface QuizQuestion {
  id: number
  prompt: string
  options: QuizOption[]
}

/** Pool of 20 questions — 10 are drawn at random each play, options are shuffled too. */
export const QUESTION_POOL: QuizQuestion[] = [
  {
    id: 1,
    prompt: "Your plans for the day suddenly fall apart. What do you do?",
    options: [
      { text: "Pull up plan B — I already had one ready", type: "planner" },
      { text: "Jump into action and fix it on the fly", type: "firefighter" },
      { text: "Shrug and see where the day takes me instead", type: "freespirit" },
      { text: "Take a breath, it's not a big deal", type: "rock" },
    ],
  },
  {
    id: 2,
    prompt: "You're running late to something important. What's your move?",
    options: [
      { text: "I'm never late — I left buffer time for exactly this", type: "planner" },
      { text: "Full speed mode, texting ahead, making it work", type: "firefighter" },
      { text: "Eh, I'll get there when I get there", type: "freespirit" },
      { text: "Stay calm, rushing only makes it worse", type: "rock" },
    ],
  },
  {
    id: 3,
    prompt: "A friend cancels on you last minute. How do you react?",
    options: [
      { text: "Slightly annoyed — I'd planned the whole evening", type: "planner" },
      { text: "No worries, I'll fill the time with something useful", type: "firefighter" },
      { text: "Great, unexpected free time — adventure awaits", type: "freespirit" },
      { text: "Totally fine, we'll catch up another day", type: "rock" },
    ],
  },
  {
    id: 4,
    prompt: "You walk into a messy, disorganized situation. Your first instinct?",
    options: [
      { text: "Sort it into a clear step-by-step system", type: "planner" },
      { text: "Roll up my sleeves and tackle the worst part first", type: "firefighter" },
      { text: "Find the fun in the mess and improvise", type: "freespirit" },
      { text: "Stay calm and slowly bring order to it", type: "rock" },
    ],
  },
  {
    id: 5,
    prompt: "How do you usually make a big decision?",
    options: [
      { text: "Weigh every option, maybe a pros-and-cons list", type: "planner" },
      { text: "Trust my gut and act fast", type: "firefighter" },
      { text: "Whatever feels most exciting in the moment", type: "freespirit" },
      { text: "Sleep on it and let the answer settle", type: "rock" },
    ],
  },
  {
    id: 6,
    prompt: "It's a free weekend with zero obligations. What happens?",
    options: [
      { text: "I've already scheduled it out to make the most of it", type: "planner" },
      { text: "I finally knock out that long to-do list", type: "firefighter" },
      { text: "No plans! I'll follow whatever sounds fun", type: "freespirit" },
      { text: "Slow morning, comfy clothes, no rush at all", type: "rock" },
    ],
  },
  {
    id: 7,
    prompt: "Something goes wrong in a group and everyone looks stressed. You...",
    options: [
      { text: "Lay out a clear plan to get back on track", type: "planner" },
      { text: "Take charge and start solving it immediately", type: "firefighter" },
      { text: "Crack a joke to lighten the mood", type: "freespirit" },
      { text: "Become the calm voice that steadies everyone", type: "rock" },
    ],
  },
  {
    id: 8,
    prompt: "How does your phone's calendar look?",
    options: [
      { text: "Color-coded, detailed, and beautiful", type: "planner" },
      { text: "Packed with things I'm actively juggling", type: "firefighter" },
      { text: "Calendar? I go off vibes", type: "freespirit" },
      { text: "A few key things, nothing overwhelming", type: "rock" },
    ],
  },
  {
    id: 9,
    prompt: "You're handed a surprise you weren't expecting. Your reaction?",
    options: [
      { text: "Quickly figure out how it fits into my plans", type: "planner" },
      { text: "Adrenaline! Let's deal with this right now", type: "firefighter" },
      { text: "Love a surprise — bring it on", type: "freespirit" },
      { text: "Take it in stride, no need to overreact", type: "rock" },
    ],
  },
  {
    id: 10,
    prompt: "What's your relationship with a to-do list?",
    options: [
      { text: "It's sacred. Checking things off is bliss", type: "planner" },
      { text: "I make one when things pile up, then crush it", type: "firefighter" },
      { text: "I write them and immediately lose them", type: "freespirit" },
      { text: "A loose mental list is enough for me", type: "rock" },
    ],
  },
  {
    id: 11,
    prompt: "Your ideal trip looks like...",
    options: [
      { text: "A full itinerary, bookings confirmed weeks ahead", type: "planner" },
      { text: "A packed schedule squeezing in everything", type: "firefighter" },
      { text: "A one-way ticket and total spontaneity", type: "freespirit" },
      { text: "A relaxed pace with room to just be", type: "rock" },
    ],
  },
  {
    id: 12,
    prompt: "Two people are arguing near you. What do you do?",
    options: [
      { text: "Propose a fair, structured way to resolve it", type: "planner" },
      { text: "Step in and shut it down fast", type: "firefighter" },
      { text: "Try to defuse it with humor", type: "freespirit" },
      { text: "Stay neutral and calmly hear both sides", type: "rock" },
    ],
  },
  {
    id: 13,
    prompt: "How do you feel about surprises being sprung on you?",
    options: [
      { text: "I'd honestly prefer a heads-up", type: "planner" },
      { text: "Fine, as long as I can react quickly", type: "firefighter" },
      { text: "Yes please — the more unexpected the better", type: "freespirit" },
      { text: "I take them calmly, good or bad", type: "rock" },
    ],
  },
  {
    id: 14,
    prompt: "The power goes out for the whole evening. You...",
    options: [
      { text: "Grab the flashlight I keep exactly for this", type: "planner" },
      { text: "Spring into fix-it mode and check the fuse box", type: "firefighter" },
      { text: "Light some candles and turn it into an event", type: "freespirit" },
      { text: "Relax — it'll come back on eventually", type: "rock" },
    ],
  },
  {
    id: 15,
    prompt: "When you cook, what's your style?",
    options: [
      { text: "Recipe followed exactly, ingredients measured", type: "planner" },
      { text: "Fast and efficient, whatever gets it done", type: "firefighter" },
      { text: "No recipe — I improvise and hope for the best", type: "freespirit" },
      { text: "Easygoing, I make the same comforting favorites", type: "rock" },
    ],
  },
  {
    id: 16,
    prompt: "How do you handle a long wait in a line or lobby?",
    options: [
      { text: "Use the time productively — I planned for it", type: "planner" },
      { text: "Get restless and look for a faster option", type: "firefighter" },
      { text: "Wander off and find something interesting nearby", type: "freespirit" },
      { text: "Chill — I'm in no rush", type: "rock" },
    ],
  },
  {
    id: 17,
    prompt: "Your friends describe you as the one who...",
    options: [
      { text: "Always has the details handled", type: "planner" },
      { text: "Gets things done when it matters", type: "firefighter" },
      { text: "Makes everything more fun and spontaneous", type: "freespirit" },
      { text: "They can always count on to stay calm", type: "rock" },
    ],
  },
  {
    id: 18,
    prompt: "You get a bit of unexpected money. What's the plan?",
    options: [
      { text: "Straight into savings with a clear goal", type: "planner" },
      { text: "Finally handle that thing I've been putting off", type: "firefighter" },
      { text: "Something spontaneous and fun, obviously", type: "freespirit" },
      { text: "No rush — I'll decide when I decide", type: "rock" },
    ],
  },
  {
    id: 19,
    prompt: "A big change is coming into your life. How do you feel?",
    options: [
      { text: "Ready — I've already mapped out the transition", type: "planner" },
      { text: "Energized and ready to take it head-on", type: "firefighter" },
      { text: "Excited! New chapters are the best part", type: "freespirit" },
      { text: "Steady — change happens, I'll adapt in time", type: "rock" },
    ],
  },
  {
    id: 20,
    prompt: "It's morning. What are the first 10 minutes like?",
    options: [
      { text: "A set routine I follow like clockwork", type: "planner" },
      { text: "Straight into the day, hitting the ground running", type: "firefighter" },
      { text: "Depends entirely on my mood that day", type: "freespirit" },
      { text: "Slow and easy — no need to rush into it", type: "rock" },
    ],
  },
]

export const QUESTIONS_PER_QUIZ = 10
