export const dateContent = {
  // Landing Page
  landing: {
    title: "You're Invited",
    subtitle: "To Something Special",
    description: "A curated experience awaits you...",
    ctaText: "Begin the Journey",
  },

  // Welcome Section
  welcome: {
    greeting: "Hey You ✨",
    message: [
      "So… after what felt like negotiating a very exclusive appointment, Sunday is finally happening 😂",
      "I’ve put together a little something for you. Take your time going through it, consider it a sneak peek of what I have planned.",
      " This has been the longest week ever… so I figured, why wait until Sunday to start making it memorable? 😉✨"
    ],
    signature: "",
  },

  // Photo Gallery
  gallery: {
    title: "Favourite Pictures",
    subtitle: "",
    photos: [
      {
        id: 1,
        src: "./first.jpeg",
        caption: "",
        alt: "Gallery photo 1",
      },
      {
        id: 2,
        src: "./second.jpeg",
        caption: "",
        alt: "Gallery photo 2",
      },
      {
        id: 3,
        src: "./third.jpeg",
        caption: "",
        alt: "Gallery photo 3",
      },
      {
        id: 4,
        src: "./fourth.jpeg",
        caption: "",
        alt: "Gallery photo 4",
      },
    ],
  },

  // Date Instructions
  instructions: {
    title: "The Plan",
    subtitle: "Here's what you need to know",
    cards: [
      {
        id: 1,
        icon: "calendar",
        title: "When",
        content: "9 August 2026",
        description: ["We finally made it happen", "Don’t be late. I have plans for us 😉"],
      },
      {
        id: 2,
        icon: "shirt",
        title: "Dress Vibe",
        content: "Casual, but make it cute",
        description: ["Nothing too serious, comfortable, effortless, and very you...", "Think sundowner vibes that could turn into fine dining or cracker zaks."],
      },
      {
        id: 3,
        icon: "sparkles",
        title: "What to Expect",
        content: "Good food. Great conversation. A few surprises.",
        description: ["I’ll handle the rest.", "You just bring that smile."],
      },
      {
        id: 4,
        icon: "heart",
        title: "My Promise",
        content: "A genuinely good time together.",
        description: ["No pressure. No expectations. Just good energy and a date worth remembering."],
      },
    ],
  },

  // Game Settings
  game: {
    title: "One Last Thing...",
    subtitle: "Complete this challenge to unlock the secret details",
    instruction: "Tap the hearts as they appear!",
    targetScore: 10,
    timeLimit: 15, // seconds
    winMessage: "You did it! 🎉",
    loseMessage: "So close! Try again?",
  },

  // Reveal Content (Locked until game complete)
  reveal: {
    title: "The Secret Spot 🗺️",
    location: {
      name: "The Blockman ",
      address: "33 on, 4th Ave, Parkhurst, Randburg, 2120",
      hint: "15:30, 9 August 2026",
    },
    secretMessage: " Cant wait to see you 💕 ",
    endingNote: "See you Soon ✨",
    ctaText: "Save the Date",
  },

  // Progress Steps
  steps: [
    { id: 1, name: "Welcome" },
    { id: 2, name: "Gallery" },
    { id: 3, name: "Details" },
    { id: 4, name: "Challenge" },
    { id: 5, name: "Reveal" },
  ],
};

export type DateContentType = typeof dateContent;
