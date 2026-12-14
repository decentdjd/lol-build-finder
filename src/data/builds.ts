// One entry per champion + mode (+ role for Draft and Ranked).
// Only add builds from a named source you've checked yourself.
// Set placeholder: true for anything that is example data.

export type Mode =
  | "ARAM Mayhem"
  | "Standard ARAM"
  | "Swiftplay"
  | "Draft"
  | "Ranked Solo/Duo"
  | "Arena 3v3";

export type Role = "Top" | "Jungle" | "Middle" | "Bottom" | "Support";

export type Rarity = "Prismatic" | "Gold" | "Silver";

export type Build = {
  champion: string; // Riot Data Dragon id, e.g. "Ahri", "Kaisa", "MonkeyKing"
  mode: Mode;
  role?: Role; // only for Draft and Ranked Solo/Duo
  patch: string; // patch the build was checked on, e.g. "26.24"
  dateChecked: string; // e.g. "December 14, 2026"
  placeholder: boolean; // true = example data, not a real recommendation
  sources: { name: string; url: string }[];
  runes?: { name: string; note?: string }[]; // standard modes
  augments?: { name: string; rarity: Rarity; explanation: string }[]; // ARAM Mayhem and Arena (text only)
  items: { name: string; itemId?: string; note?: string }[];
  mechanic: string;
  skillOrder: string;
  combos: string[];
  tips: string[];
  synergies: string[];
};

export const builds: Build[] = [
  {
    champion: "Ahri",
    mode: "Standard ARAM",
    patch: "26.24",
    dateChecked: "December 14, 2026",
    placeholder: true,
    sources: [{ name: "Example source (not real)", url: "https://www.leagueoflegends.com" }],
    runes: [
      { name: "Example keystone rune", note: "Placeholder text to show the layout" },
      { name: "Example secondary rune" },
    ],
    items: [
      { name: "Example starting item", note: "Placeholder" },
      { name: "Example core item" },
    ],
    mechanic: "Placeholder: the champion's key mechanic will be explained here.",
    skillOrder: "Placeholder: e.g. max one ability first, then the next.",
    combos: ["Placeholder combo 1", "Placeholder combo 2"],
    tips: ["Placeholder gameplay tip"],
    synergies: ["Placeholder item or augment combination"],
  },
];
