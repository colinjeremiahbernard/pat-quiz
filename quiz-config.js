/**
 * CUSTOMIZE THIS FILE FOR PAT!
 * Every screen, question, inside-joke reaction, and finale scratch-off reward
 * is driven from this single file.
 */
export const QUIZ_CONFIG = {
  recipientName: "Pat",
  senderName: "Me", // e.g., your name or nickname
  headerBadge: "For Pat",
  pageTitle: "For Pat 👀 — The Quiz",

  intro: {
    emoji: "👀",
    eyebrow: "Unofficial Friendship Audit",
    title: "Hey Pat, quick check.",
    subtitle:
      "I made a tiny quiz full of things only you would remember. Let’s see how much of our lore actually survived in your brain.",
    chips: ["6 questions", "~2 mins", "Secret prize at the end"],
    cta: "Let’s see what I remember",
  },

  questions: [
    {
      id: "q1",
      type: "choice",
      eyebrow: "Question 1 · Origin Story",
      prompt: "What kicked off our longest-running inside joke?",
      clue: "Hint: think late night, questionable judgment, and zero regrets.",
      options: [
        {
          label: "The 2 AM food order incident",
          correct: true,
          reaction: "Correct! Still iconic. Neither of us recovered financially or emotionally.",
        },
        {
          label: "Getting lost 4 minutes from the destination",
          correct: false,
          reaction: "Okay, that ALSO happened, just not the main canon event.",
        },
        {
          label: "The forbidden playlist",
          correct: false,
          reaction: "We agreed never to speak of that queue again.",
        },
        {
          label: "All of the above, honestly",
          correct: false,
          reaction: "Tempting answer, but pick the actual original sin.",
        },
      ],
    },
    {
      id: "q2",
      type: "who",
      eyebrow: "Question 2 · Who Said It?",
      prompt: "Who is way more likely to say: “I’m literally 5 minutes away” while still in the shower?",
      clue: "Be honest with yourself here, Pat.",
      options: [
        {
          name: "Pat",
          emoji: "🧢",
          correct: true,
          reaction: "Self-awareness unlocked. Five minutes in Pat-time is a whole podcast episode.",
        },
        {
          name: "Me",
          emoji: "😇",
          correct: false,
          reaction: "Nice try blaming me. The receipts say otherwise.",
        },
      ],
    },
    {
      id: "q3",
      type: "slider",
      eyebrow: "Question 3 · Memory Check",
      prompt: "On a scale from 1 to 100, how chaotic was our most recent hangout?",
      clue: "Drag the slider to lock in the official chaos rating.",
      min: 1,
      max: 100,
      step: 1,
      initial: 50,
      unit: "%",
      answer: 88,
      tolerance: 15,
      exactReaction: "Spot on. 88% pure unfiltered chaos, 12% pretending we had a plan.",
      closeReaction: "Pretty close! The official committee clocked it at 88% chaos.",
      missReaction: "Way off! You’re romanticizing how calm we were—it was easily an 88%.",
    },
    {
      id: "q4",
      type: "choice",
      eyebrow: "Question 4 · Emergency Protocol",
      prompt: "If we’re both starving and indecisive, what always wins?",
      options: [
        {
          label: "Tacos / late-night takeout",
          correct: true,
          reaction: "Undefeated champion. Solves 99% of life’s problems.",
        },
        {
          label: "A suspiciously fancy salad",
          correct: false,
          reaction: "Who are you and what have you done with Pat?",
        },
        {
          label: "Cooking something ambitious at home",
          correct: false,
          reaction: "We talk about it for 20 minutes and then open a delivery app.",
        },
        {
          label: "Just drinking iced coffee and calling it dinner",
          correct: false,
          reaction: "Close second, honestly, but not the official emergency meal.",
        },
      ],
    },
    {
      id: "q5",
      type: "who",
      eyebrow: "Question 5 · Group Chat Lore",
      prompt: "Who sends a 45-second voice note that could’ve been a 4-word text?",
      options: [
        {
          name: "Pat",
          emoji: "🎙️",
          correct: true,
          reaction: "And honestly? Never stop. It’s basically a daily mini-podcast.",
        },
        {
          name: "Me",
          emoji: "📱",
          correct: false,
          reaction: "False. My texts are essays, not voice notes.",
        },
      ],
    },
    {
      id: "q6",
      type: "choice",
      eyebrow: "Final Question · The Verdict",
      prompt: "What’s the unspoken rule whenever we hang out?",
      options: [
        {
          label: "No matter the plan, we leave laughing about something dumb",
          correct: true,
          reaction: "100% locked in. Best rule we’ve got.",
        },
        {
          label: "Everyone goes home early",
          correct: false,
          reaction: "Biggest lie ever told before 9 PM.",
        },
        {
          label: "Zero side quests allowed",
          correct: false,
          reaction: "The side quests ARE the main plot.",
        },
      ],
    },
  ],

  results: {
    tiers: [
      {
        minScore: 5,
        badge: "Certified Day-One 🏆",
        headline: "Okay Pat, your memory is scary good.",
        summary: "You actually remembered the lore. Respect.",
      },
      {
        minScore: 3,
        badge: "Solid Co-Conspirator ✨",
        headline: "Pretty solid, Pat!",
        summary: "A couple of suspicious misses, but your heart is in the right place.",
      },
      {
        minScore: 0,
        badge: "Selective Memory 😅",
        headline: "Pat… did you black out our whole friendship?",
        summary: "We clearly need a debrief soon to refresh the archives.",
      },
    ],
    scratchCard: {
      coverLabel: "SCRATCH HERE WITH YOUR THUMB",
      coverSublabel: "Pat’s official prize inside ✨",
      secretLabel: "Redeemable Anytime",
      secretTitle: "One free coffee / snack run — on me ☕",
      secretNote: "Screenshot this and send it over to claim it.",
    },
  },
};
