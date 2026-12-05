// Saga definitions: parts → chapters (matched by exact post title, in reading order).
export const AUTHOR = { name: "Khush", userName: "Khush" };

export const SAGAS = [
  {
    id: "mario-saga",
    title: "The Zokket Chronicles",
    subtitle: "A Mario & Luigi Saga",
    tagline: "Moon gates, sky fortresses, a ticking Ghlom Shockwave… and one very brave cart.",
    theme: "mario",
    emoji: "🍄",
    colors: ["#ff4f4a", "#e52521", "#9e1411"],
    parts: [
      {
        title: "Prologue: World Adventures",
        emoji: "🍄",
        chapters: [
          ["Larry's Airship Adventure", "🛩️"],
          ["Pokey Pandemonium", "🌵"],
        ],
      },
      {
        title: "Part 1: The Moon Gate",
        emoji: "🌙",
        chapters: [
          ["Unlocking the Moon Gate: A Mario Adventure", "🌙"],
          ["Defeating Mega Sharkbone: A Grand Adventure", "🦈"],
          ["The Grand Reunion: Confronting the Colossal Mega Sharkbone", "🔺"],
          ["Snaptor Invasion: The Battle for Wingari Village", "🦖"],
          ["Storming Iggy's Castle: A Desert Showdown", "🏜️"],
          ["An Unforeseen Encounter: The Extension Corps and Master Zokket", "⚠️"],
        ],
      },
      {
        title: "Part 2: Beachfront & Wendy's Fortress",
        emoji: "🏖️",
        chapters: [
          ["Infiltrating Bowser's Beachfront Outpost", "🐢"],
          ["Beachfront Battle: The Mario Brothers Reunion", "🏖️"],
          ["The Quest for Wendy's Fortress: A Sea Pearl Hunt", "🦪"],
          ["Rancid Rapids: Mayhem at Bowser's Beachfront Bash", "🌊"],
          ["Operation: Wendy's Fortress - A Heroic Gauntlet", "🏰"],
        ],
      },
      {
        title: "Part 3: Icee Village & the Skies",
        emoji: "❄️",
        chapters: [
          ["Icee Village: A Chilling Adventure and Shocking Revelations", "❄️"],
          ["The Gloom Shockwave: Sundered Skies", "⚡"],
          ["The Blizzard & the Underground Lab", "🧪"],
          ["The Enigmatic Ice Spike Cave", "🧊"],
          ["Lemmy's Airship: A High-Flying Adventure", "🚡"],
          ["Ascent to the Clouds: A Koopa Confrontation", "☁️"],
          ["Adventures in Skyvine City: A Heroic Infiltration", "🏙️"],
          ["Bullet Bill Chaos: A Sky-High Mario Adventure", "🚁"],
          ["The Rainbow Bridges: A Technikki Adventure", "🌈"],
          ["Roy’s Floating Fortress: An Unexpected Ambush and a Chaotic Encounter", "🎈"],
        ],
      },
      {
        title: "Part 4: Toad Mining & Bowserland",
        emoji: "⛏️",
        chapters: [
          ["Chaos at Toad Mining Co.: A Heroic Journey", "🏭"],
          ["Monty Mole Mayhem: A Snack Run Gone Wild", "🥤"],
          ["The Perilous Path to Toad Mining Company: A Race Against the Ghlom Shockwave", "⏳"],
          ["Depths of the Mineshaft: A Perilous Treasure Hunt", "⛏️"],
          ["The Unforeseen Detour: Sticklem Oil Shortage in the Midst of War", "🛢️"],
          ["Navigating Hammer Bro Alley: A Perilous Journey 😱", "🔨"],
          ["The Great Yoshi-Koopa Skirmish: A Rescue Mission", "🦖"],
        ],
      },
      {
        title: "Part 5: Bowser's Castle & Fortress Zokket",
        emoji: "🔥",
        chapters: [
          ["Infiltrating Bowser's Castle: A Race Against Time", "🏰"],
          ["The Final Confrontation: Triumph Over Bowser and the Shadows of Glhom", "👑"],
          ["Fortress Zokket", "⚔️"],
        ],
      },
      {
        title: "Bonus Stories",
        emoji: "🏆",
        bonus: true,
        chapters: [
          ["The Great Mushroom Kingdom Traffic Jam of 2005", "🚦"],
          ["Mario's Trophy Case", "🏆"],
        ],
      },
    ],
    cast: {
      heroes: ["Mario", "Luigi", "Technikki", "IDLE", "Collio", "Ellow", "Ireen", "Loog", "Crenna", "Muligi", "Dulles", "Snoutlet", "Teagan", "Toadette", "Yoshi"],
      villains: ["Bowser", "Zokket", "Mega Sharkbone", "Roy", "Wendy", "Iggy", "Lemmy", "Larry", "Hammer Bro", "Monty Mole"],
    },
  },
];

export const COMING_SOON = [
  { title: "Camel SMP", subtitle: "Rise of a Server", emoji: "🐫", colors: ["#f6c56b", "#d99a3a", "#8a5a1c"] },
  { title: "If X Ran a Minecraft Server", subtitle: "The Anthology", emoji: "🧱", colors: ["#6fcf5a", "#3e9b35", "#1f5a1c"] },
];

// Build-time text fixes (AI glitches in source posts); blog posts stay untouched.
export const FIXUPS = [["Toadette's精准投掷", "Toadette's precise throws"]];
