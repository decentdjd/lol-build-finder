export type ChangeEntry = {
  name: string;
  image?: string; // e.g. "champion/Kaisa.png" or "item/6662.png"
  changes: string[];
};

export type PatchSection = {
  title: string;
  entries?: ChangeEntry[]; // champions and items (with pictures)
  items?: string[]; // runes and game modes (bullet points only)
};

export type PatchNote = {
  patch: string;
  date: string;
  sourceUrl: string;
  ddragon: string; // Riot image version for this patch
  sections: PatchSection[];
};

// Newest patch goes at the TOP of this list.
export const patchNotes: PatchNote[] = [
  {
    patch: "26.24",
    date: "December 8, 2026",
    sourceUrl: "https://www.leagueoflegends.com/en-us/news/game-updates/league-of-legends-patch-26-24-notes",
    ddragon: "16.24.1",
    sections: [
      {
        title: "Champion buffs",
        entries: [
          { name: "Akshan", image: "champion/Akshan.png", changes: ["E and R now apply on-hit effects at 30% (up from 25%)", "Helps on-hit builds"] },
          { name: "Ivern", image: "champion/Ivern.png", changes: ["Q AP ratio 70% to 80%", "E shield AP ratio 50% to 60%, with a lower base shield", "AP builds get stronger"] },
          { name: "Kennen", image: "champion/Kennen.png", changes: ["E attack speed lasts 5 seconds instead of 4, and is bigger at higher ranks", "R hits harder at ranks 1 and 2"] },
          { name: "Neeko", image: "champion/Neeko.png", changes: ["Attack speed ratio 0.67 to 0.7", "W on-hit damage now adds 30% bonus AD", "E's minimum root lasts longer"] },
          { name: "Nocturne", image: "champion/Nocturne.png", changes: ["More attack damage, armor and magic resist growth per level"] },
          { name: "Rumble", image: "champion/Rumble.png", changes: ["R damage per tick 10% to 12% AP", "R max damage 200% to 240% AP"] },
          { name: "Ryze", image: "champion/Ryze.png", changes: ["Q AP ratio 55% to 60%", "E AP ratio 50% to 60%"] },
          { name: "Vayne", image: "champion/Vayne.png", changes: ["Q bonus damage up 10% AD at every rank"] },
          { name: "Ziggs", image: "champion/Ziggs.png", changes: ["More mana per level", "W base damage up at ranks 2 to 5"] },
        ],
      },
      {
        title: "Champion nerfs",
        entries: [
          { name: "Briar", image: "champion/Briar.png", changes: ["Q bonus AD ratio 80% to 60%", "E wall damage and max damage reduced"] },
          { name: "Darius", image: "champion/Darius.png", changes: ["Passive bleed 30% to 25% bonus AD per stack"] },
          { name: "Ekko", image: "champion/Ekko.png", changes: ["Less mana growth", "Less base health regeneration"] },
          { name: "Kai'Sa", image: "champion/Kaisa.png", changes: ["Q base damage down 5 at every rank", "Q AP ratio 20% to 15%"] },
          { name: "Leona", image: "champion/Leona.png", changes: ["Base armor 43 to 38"] },
          { name: "Wukong", image: "champion/MonkeyKing.png", changes: ["Clone damage down 5 percentage points", "R cooldown now 130 / 120 / 110 seconds (was 130 / 110 / 90)"] },
          { name: "Xayah", image: "champion/Xayah.png", changes: ["Attack damage growth 3.5 to 3 per level"] },
        ],
      },
      {
        title: "Champion adjustments",
        entries: [
          { name: "Shaco", image: "champion/Shaco.png", changes: ["Passive poison bonus caps at 30 (was 50)", "Passive now adds 10% bonus AD scaling", "Lower W AP ratios", "Riot suggests Umbral Glaive for AD Shaco"] },
        ],
      },
      {
        title: "Items",
        entries: [
          { name: "Iceborn Gauntlet", image: "item/6662.png", changes: ["Ability Haste 15 to 20"] },
        ],
      },
      {
        title: "Runes",
        items: [
          "No rune balance changes",
          "Bug fix: Aftershock and Glacial Augment cooldowns no longer refresh after revive states",
        ],
      },
      {
        title: "ARAM Mayhem",
        items: [
          "Hands Off The Talent (buff): 22% bonus AD, up from 15%",
          "Upgrade Sundered Sky (buff): Missing health healing 9% to 15%",
          "Ultra Hydra (nerf): Active 6% to 4% max HP on the target and 10% to 7% on others; passive 80% to 60% AD",
          "Take 'em Down Down Down (nerf): Now 75 to 275 flat damage plus 10% missing HP (was 17% missing HP)",
          "Big Shot (adjustment): Now 10% bonus AD plus 40 (was 25% bonus AD)",
          "Titan's Resolve (nerf): Needs 8 stacks per Juggernautmaxxing level instead of 7",
          "Brass Blast (adjustment): Damage and ratios reworked",
          "One-Hit Wonder (new effect): Now also converts slot Ability Haste",
          "Surge Field (rework): Now a summoner spell that creates a 10-second zone with 40% move speed, 150 Ability Haste and missiles dealing 30% of damage dealt; 60-second cooldown",
          "Several bug fixes, including Pandora's Box and Ultra Hydra removing Tiamat",
        ],
      },
      {
        title: "Arena",
        items: ["No Arena changes this patch"],
      },
      {
        title: "Ranked",
        items: ["Ranked Season 3 2026 ends January 6, 2027 at 11:59 PM local server time"],
      },
    ],
  },
];
