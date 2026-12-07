/**
 * Personalized quiz config for Pat (from Anseam).
 */
export const QUIZ_CONFIG = {
  recipientName: "Pat",
  senderName: "Anseam",
  headerBadge: "Pat the Fun Girl",
  pageTitle: "Pat the Fun Girl 👀 — The Quiz",

  intro: {
    emoji: "👀",
    eyebrow: "Official Pat Audit",
    title: "Hey Pat, quick check.",
    subtitle:
      "I put together a tiny quiz full of details only you (and everyone who knows you) would recognize. Ready to prove your memory?",
    chips: ["6 questions", "~2 mins", "Real prize at the end"],
    cta: "Start the quiz",
  },

  questions: [
    {
      id: "q1",
      type: "choice",
      eyebrow: "Question 1 · Arrival Status",
      prompt: "Pat says, “I’m on my way.” Where is Pat actually?",
      options: [
        {
          label: "Around the corner",
          correct: false,
          reaction: "Optimistic, but we both know “on my way” starts way earlier than that.",
        },
        {
          label: "Still getting dressed",
          correct: true,
          reaction: "Bingo. Putting on the outfit while texting “I’m on my way” is classic Pat.",
        },
        {
          label: "At the wrong address",
          correct: false,
          reaction: "Not this time—getting out the door is the real boss fight.",
        },
        {
          label: "Already there, watching us panic",
          correct: false,
          reaction: "Nice plot twist, zero chance.",
        },
      ],
    },
    {
      id: "q2",
      type: "choice",
      eyebrow: "Question 2 · Signature Audio",
      prompt: "Which sentence can you hear in Pat’s voice?",
      options: [
        {
          label: "“Let’s keep this short.”",
          correct: false,
          reaction: "Since when has Pat ever kept a good story short?",
        },
        {
          label: "“I’ll have whatever you’re having.”",
          correct: false,
          reaction: "Nope—Pat definitely knows what she wants to order.",
        },
        {
          label: "“I’m coming.”",
          correct: true,
          reaction: "100%. Anyone who knows you can hear that exact tone right now.",
        },
        {
          label: "“I have absolutely no opinion.”",
          correct: false,
          reaction: "Biggest lie on this whole screen.",
        },
      ],
    },
    {
      id: "q3",
      type: "choice",
      eyebrow: "Question 3 · Menu Lore",
      prompt: "What’s Pat’s signature order?",
      options: [
        {
          label: "One hamburger and a caipirinha",
          correct: true,
          reaction: "Undefeated combo. Burger + caipirinha never misses.",
        },
        {
          label: "Whatever’s on special",
          correct: false,
          reaction: "Why gamble when perfection is already on the menu?",
        },
        {
          label: "A salad and no fries",
          correct: false,
          reaction: "Who are you and what have you done with Pat?",
        },
        {
          label: "“Just a bite” of everyone else’s food",
          correct: false,
          reaction: "A fun bonus move, not the main signature order.",
        },
      ],
    },
    {
      id: "q4",
      type: "choice",
      eyebrow: "Question 4 · True Lore",
      prompt: "Which of these stories actually happened?",
      options: [
        {
          label: "Pat joined the wrong birthday dinner and stayed for cake",
          correct: false,
          reaction: "Honestly sounds plausible, but nope—not the real one!",
        },
        {
          label: "Pat accidentally started a group chat with three strangers",
          correct: false,
          reaction: "Chaotic, yes, but try again.",
        },
        {
          label: "Pat brought an empty container to a potluck and called it meal prep",
          correct: false,
          reaction: "Funny, but fake. Pick the real Pat energy.",
        },
        {
          label: "Pat likes to go out without a bra",
          correct: true,
          reaction: "Facts. Unbothered, comfortable, and living by her own rules.",
        },
      ],
    },
    {
      id: "q5",
      type: "choice",
      eyebrow: "Question 5 · Name Check",
      prompt: "What name would make Pat turn around in a crowded room?",
      options: [
        {
          label: "Professor Pat",
          correct: false,
          reaction: "Too formal—she’d keep walking.",
        },
        {
          label: "Pat the fun girl",
          correct: true,
          reaction: "There she is! Instant head turn.",
        },
        {
          label: "The Right Honourable Pat",
          correct: false,
          reaction: "Respectable title, wrong vibe.",
        },
        {
          label: "DJ Pat",
          correct: false,
          reaction: "Close in spirit, not the actual title.",
        },
      ],
    },
    {
      id: "q6",
      type: "choice",
      eyebrow: "Final Question · Group Chat",
      prompt: "If Pat could ban one phrase from the group chat, what would it be?",
      options: [
        {
          label: "“Quick question”",
          correct: false,
          reaction: "Annoying, sure, but not Pat’s #1 nemesis.",
        },
        {
          label: "“Who’s bringing ice?”",
          correct: false,
          reaction: "Not the trigger phrase!",
        },
        {
          label: "“Hurry up”",
          correct: true,
          reaction: "Locked in. Let Pat get dressed in peace!",
        },
        {
          label: "“Let’s make another group chat”",
          correct: false,
          reaction: "Everyone hates that one, but “Hurry up” hits closer to home.",
        },
      ],
    },
  ],

  results: {
    tiers: [
      {
        minScore: 5,
        badge: "Certified Pat the Fun Girl 🏆",
        headline: "Okay Pat, 10/10 self-awareness.",
        summary: "You know your own lore inside and out. Respect.",
      },
      {
        minScore: 3,
        badge: "Honorary Fun Girl ✨",
        headline: "Pretty solid, Pat!",
        summary: "A couple of misses, but the burger & caipirinha spirit is intact.",
      },
      {
        minScore: 0,
        badge: "Still Getting Dressed 😅",
        headline: "Pat… were you rushing through this?",
        summary: "Take a breath—at least nobody’s telling you to hurry up here.",
      },
    ],
    scratchCard: {
      coverLabel: "SCRATCH TO REVEAL PAT’S PRIZE",
      coverSublabel: "Pat’s official prize inside ✨",
      secretLabel: "Redeemable Anytime",
      secretTitle: "🎉 Pat, your next meal is on me!",
      secretNote:
        "You pick the place, I’ll pick up the bill, and you get first dibs on dessert. Redeem by texting me “Pat’s prize.”",
    },
  },
};
