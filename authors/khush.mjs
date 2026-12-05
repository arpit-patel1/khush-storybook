// Saga definitions: parts → chapters (matched by exact post title, in reading order).
export const AUTHOR = { name: "Khush", userName: "Khush" };
export const APP = { name: "Khush's Books", themeColor: "#0b1e4a", floaties: ["⭐", "🪙", "🍄", "⭐", "🌙"], confetti: ["⭐", "🍄", "🪙", "🎉", "✨", "🏆"] };
export const LIBRARY = { title: "Khush's Books", subtitle: "✍️ Blogging in 2026 · a young writer's journey" };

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
          ["Battle with Zokket and the Extension Corps", "💥"],
        ],
      },
      {
        title: "Bonus Stories",
        emoji: "🏆",
        bonus: true,
        chapters: [
          ["The Great Mushroom Kingdom Traffic Jam of 2005", "🚦"],
          ["Mario's Trophy Case", "🏆"],
          ["Gorgeon vs. Mario", "🏁"],
        ],
      },
    ],
    cast: {
      heroes: ["Mario", "Luigi", "Technikki", "IDLE", "Collio", "Ellow", "Ireen", "Loog", "Crenna", "Muligi", "Dulles", "Snoutlet", "Teagan", "Toadette", "Yoshi"],
      villains: ["Bowser", "Zokket", "Mega Sharkbone", "Roy", "Wendy", "Iggy", "Lemmy", "Larry", "Hammer Bro", "Monty Mole"],
    },
  },
  {
    id: "camel-smp",
    title: "Camel SMP",
    subtitle: "Rise of a Server",
    tagline: "A desert server, a legendary admin, 100,000 players… and griefers at the gates.",
    emoji: "🐫",
    colors: ["#f6c56b", "#d99a3a", "#8a5a1c"],
    parts: [
      {
        title: "Season 1: The Rise",
        emoji: "🌅",
        chapters: [
          ["The Legend of Camel Husk: Running a Minecraft Server", "🐫"],
          ["The Unstoppable Rise of Camel Husk's SMP", "📈"],
          ["Camel SMP Surpasses 100,000 Players: Is Hypixel's Crown at Risk? 👑", "👑"],
          ["The Epic Showdown: Camel SMP vs. Hypixel - A Battle for Minecraft Supremacy!", "⚔️"],
        ],
      },
      {
        title: "Season 2: Life on the Server",
        emoji: "🏜️",
        chapters: [
          ["A Day in the Life: From Noob to Pro in Camel SMP", "🏡"],
          ["The Looming Crisis of Camel SMP: A Server on the Brink", "😱"],
          ["Camel SMP Is Booming: Is This Its Peak? 🐫", "🌅"],
        ],
      },
    ],
    cast: {
      labels: ["🐫 Server crew", "⚔️ Rivals & troublemakers"],
      heroes: ["Camel Husk"],
      villains: ["Hypixel", "Griefers"],
    },
  },
  {
    id: "if-x-ran-a-server",
    kind: "anthology",
    title: "If X Ran a Minecraft Server",
    subtitle: "The Anthology",
    tagline: "Endermen admins, potato-loving legends, a sheep in charge… who runs the server today?",
    emoji: "🧱",
    colors: ["#6fcf5a", "#3e9b35", "#1f5a1c"],
    parts: [
      {
        title: "Legends & Creators in Charge",
        emoji: "👑",
        chapters: [
          ["If Minecraft Steve Ran a Minecraft Server", "⛏️"],
          ["If Mario Ran a Minecraft Server", "🍄"],
          ["If Technoblade Ran a Minecraft Server", "🥔"],
          ["If a Minecraft Server Was Run by Notch", "🕰️"],
          ["If Jeb_ Ran a Minecraft Server", "🌿"],
          ["If Mumbo Jumbo Ran a Minecraft Server: A Redstone Engineer's Playground", "🔴"],
          ["If a Random Player Ran a Minecraft SMP", "🎲"],
        ],
      },
      {
        title: "Mobs in Charge",
        emoji: "🐾",
        chapters: [
          ["If an Enderman Ran a Minecraft Server", "🟣"],
          ["When Pigs Fly: A Minecraft Server Run by Porky", "🐷"],
          ["If a Pillager Ran a Minecraft Server: A Guide to Unconventional Server Management", "🏹"],
          ["If a Wither Skeleton Ran a Minecraft Server", "💀"],
          ["Ewe-nique Adventures: If a Sheep Ran a Minecraft Server", "🐑"],
          ["If a Squid or Glow Squid Ran a Minecraft Server", "🦑"],
          ["If a Chicken Jockey Ran a Minecraft Server: A Coop of Chaos! 🐔💥", "🐔"],
        ],
      },
      {
        title: "Bonus: Wild Server Ideas",
        emoji: "💡",
        bonus: true,
        chapters: [
          ["Skyblock Archipelago: A Minecraft Server Concept", "🏝️"],
          ["Unleashing Chaos: When Minecraft SMPs Get Randomized Loot Tables", "🎁"],
          ["A World of Wonders: Exploring a Structures-Only Minecraft Server", "🏛️"],
          ["Surviving the Six-Chunk Wilderness: A Minecraft Server's Unique Challenge", "🗺️"],
          ["Villager-Powered Economy: A Minecraft Server's Trade Log Secrets", "💚"],
          ["If 100 Players in Minecraft Had to Manhunt Each Other 💥", "🏃"],
        ],
      },
    ],
  },
];

export const COMING_SOON = [];

// Build-time text fixes (AI glitches in source posts); blog posts stay untouched.
export const FIXUPS = [["Toadette's精准投掷", "Toadette's precise throws"]];
