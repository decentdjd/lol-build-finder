export type PatchNote = {
  patch: string;
  date: string;
  sourceUrl: string;
  sections: { title: string; items: string[] }[];
};

// Newest patch goes at the TOP of this list.
export const patchNotes: PatchNote[] = [
  {
    patch: "26.24",
    date: "December 8, 2026",
    sourceUrl: "https://www.leagueoflegends.com/en-us/news/game-updates/league-of-legends-patch-26-24-notes",
    sections: [
      {
        title: "Champion buffs",
        items: [
          "Akshan: E and R bullets now apply on-hit and on-attack effects at 30% (up from 25%), and E deals more damage. Makes on-hit builds more competitive with crit.",
          "Ivern: Higher AP ratios on Q (70% to 80%), W and E shield (50% to 60%), with lower base E shield. AP builds get stronger.",
          "Kennen: E attack speed buff lasts 5 seconds instead of 4 and is bigger at higher ranks. R hits harder at ranks 1 and 2.",
          "Neeko: Attack speed ratio 0.67 to 0.7, W on-hit damage now also scales with 30% bonus AD, and E's minimum root lasts longer.",
          "Nocturne: More attack damage, armor and magic resist growth per level.",
          "Rumble: R scales with 12% AP per tick (up from 10%), max damage 240% AP (up from 200%).",
          "Ryze: Q AP ratio 55% to 60%, E AP ratio 50% to 60%.",
          "Vayne: Q bonus damage up by 10% AD at every rank.",
          "Ziggs: More mana per level, and W base damage up at ranks 2 to 5.",
        ],
      },
      {
        title: "Champion nerfs",
        items: [
          "Briar: Q bonus AD ratio 80% to 60%. E wall damage and max damage reduced.",
          "Darius: Passive bleed bonus AD scaling 30% to 25% per stack.",
          "Ekko: Less mana growth and base health regeneration.",
          "Kai'Sa: Q base damage down 5 at every rank, AP ratio 20% to 15%.",
          "Leona: Base armor 43 to 38.",
          "Wukong: Clone damage down 5 percentage points. R cooldown now 130 / 120 / 110 seconds (was 130 / 110 / 90).",
          "Xayah: Attack damage growth 3.5 to 3 per level.",
        ],
      },
      {
        title: "Champion adjustments",
        items: [
          "Shaco: Passive poison bonus damage caps at 30 (was 50) but gains 10% bonus AD scaling, and W AP ratios are lower. Weakens AP Shaco and helps AD Shaco.",
        ],
      },
      {
        title: "Items",
        items: ["Iceborn Gauntlet: Ability Haste 15 to 20."],
      },
      {
        title: "Runes",
        items: [
          "No rune balance changes. Bug fix: Aftershock and Glacial Augment no longer refresh their cooldowns after revive states.",
        ],
      },
      {
        title: "ARAM Mayhem augments",
        items: [
          "Hands Off The Talent (buff): Max-range on-hit damage now uses 22% bonus AD (was 15%).",
          "Upgrade Sundered Sky (buff): Missing health healing 9% to 15%.",
          "Ultra Hydra (nerf): Active damage 6% to 4% max HP on the target and 10% to 7% on others. Passive 80% AD to 60% AD.",
          "Take 'em Down Down Down (nerf): Now 75 to 275 flat damage plus 10% missing HP (was 17% missing HP).",
          "Big Shot (adjustment): Now 10% bonus AD plus 40 bonus AD (was 25% bonus AD).",
          "Titan's Resolve (nerf): Needs 8 stacks per level instead of 7.",
          "Brass Blast (adjustment): Damage values and AD/AP ratios reworked.",
          "One-Hit Wonder (new effect): Now also converts slot Ability Haste.",
          "Surge Field (rework): Now grants a Surge Field summoner spell that creates a 10-second zone with 40% move speed, 150 Ability Haste and bonus missiles. 60-second cooldown.",
        ],
      },
      {
        title: "Arena and modes",
        items: [
          "No Arena changes listed in the official notes.",
          "Ranked Season 3 2026 ends January 6, 2027.",
        ],
      },
    ],
  },
];
