// Vansh's books: parts → stories (matched by exact post title, in reading order).
export const AUTHOR = { name: "Vansh", userName: "Vansh" };
export const APP = { name: "Vansh's Books", themeColor: "#0b1e4a", floaties: ["⭐", "🦖", "🌊", "🐻", "🌙"], confetti: ["⭐", "🦖", "🎉", "✨", "🐍", "🏆"] };
export const LIBRARY = { title: "Vansh's Books", subtitle: "✍️ Blogging in 2026 · a young writer's journey" };

export const SAGAS = [
  {
    id: "family-adventures",
    kind: "collection",
    title: "Family Adventures",
    subtitle: "Bricks, Forts & Fun",
    tagline: "LEGO kingdoms, blanket forts, roller coasters… and a little brother named Om.",
    emoji: "🏰",
    colors: ["#60a5fa", "#2563eb", "#1e3a8a"],
    parts: [
      {
        title: "Building & Playing",
        emoji: "🏗️",
        chapters: [
          ["The LEGO Labyrinth: A Mother-Son Adventure", "🌀"],
          ["The Ultimate Blanket Fort Adventure", "🛏️"],
          ["Adventures in Imagination: Om, Vansh, and the LEGO Kingdom", "👑"],
          ["Vansh's Ultimate Lego Garage: A 943-Piece Masterpiece", "🚗"],
        ],
      },
      {
        title: "Family Outings",
        emoji: "🎢",
        chapters: [
          ["The Ultimate Roller Coaster Thrill: A Family Adventure", "🎢"],
          ["Om's Kindergarten Adventure Begins!", "🎒"],
          ["The Unexpected Perils of a Three-Legged Race", "🏃"],
          ["An Epic Cinematic Journey: Experiencing Ramayana on the Big Screen", "🏹"],
        ],
      },
    ],
  },
  {
    id: "wild-nature",
    kind: "collection",
    title: "Wild Showdowns",
    subtitle: "& Wonders of Nature",
    tagline: "Cobras vs. anacondas, grizzlies vs. black bears, a hungry dino… and the mighty ocean.",
    emoji: "🐍",
    colors: ["#34d399", "#0d9488", "#134e4a"],
    parts: [
      {
        title: "Animal Showdowns",
        emoji: "⚔️",
        chapters: [
          ["Cobra vs. Anaconda: A Battle of Giants", "🐍"],
          ["Grizzly vs. Black Bear: An Unlikely Encounter", "🐻"],
          ["Fish vs. Fish: Understanding Aggression in the Aquatic World", "🐟"],
          ["The Unexpected Hunt: A Dino's Tale", "🦖"],
        ],
      },
      {
        title: "Wonders of Nature",
        emoji: "🌍",
        chapters: [
          ["The Four Elements: A New Perspective", "🔥"],
          ["The Curious Voyage of the Airship", "🎈"],
          ["The Ocean: A Realm of Wonder and Raw Power", "🌊"],
          ["Ocean", "🐚"],
        ],
      },
    ],
  },
  {
    id: "big-ideas",
    kind: "collection",
    title: "Big Ideas",
    subtitle: "Friends, Facts & Fun",
    tagline: "Friendship stories, number adventures, the color orange, all 50 states… and the mystery of “hh”.",
    emoji: "💡",
    colors: ["#e879f9", "#c026d3", "#701a75"],
    parts: [
      {
        title: "Friendship Stories",
        emoji: "🤝",
        chapters: [
          ["The Epic Rivalry: 67 Kid vs 21 Kid", "⚡"],
          ["Building Friendships Through Recreational Activities", "⚽"],
          ["The Enduring Power of Friendship", "💛"],
          ["The Day Numbers Discovered Fellowship", "🔢"],
          ["Cash & Nico: Dominating Minecraft with Custom Challenges and Epic Adventures", "⛏️"],
        ],
      },
      {
        title: "Learn with Vansh",
        emoji: "📚",
        chapters: [
          ["The Complete Guide to Learning the Alphabet", "🔤"],
          ["Understanding Mouse Phobia in Parents", "🐭"],
          ["When Ships Meet Disaster: Lessons from Maritime History", "🚢"],
          ["Understanding Opposites: A Beginner's Guide", "↔️"],
          ["The Vibrant World of Orange", "🍊"],
          ["The Elusive \"hh\": A Deep Dive into Its Potential Meanings", "🤔"],
          ["🗺️ The Diverse Tapestry of U.S. States! 🇺🇸", "🗺️"],
        ],
      },
    ],
  },
];
