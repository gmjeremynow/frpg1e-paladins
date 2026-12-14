/**
 * "A plethora of paladins" (Christopher Wood, Dragon #106, February 1986, p.45-56): seven fighter subclasses,
 * one for each alignment other than lawful good. Pure data and functions, no Foundry calls.
 */
export const MID = "frpg1e-paladins";
export const SRC = "Dragon #106 p.45-56";
export const ord = n => `${n}${[, "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] ?? "th"}`;

/** Character Classes Table III: [min, max] ("pr" = prime requisite, no maximum; 18.00 = 18/00). */
const pr = 25;
export const LIMITS = {
  myrikhan: { str: [8, 18.00], int: [12, pr], wis: [13, pr], dex: [9, 18], con: [8, 18], cha: [10, 18] },
  garath: { str: [9, 18.00], int: [10, 18], wis: [12, pr], dex: [8, 18], con: [8, 18], cha: [13, pr] },
  lyan: { str: [12, pr], int: [7, 16], wis: [12, pr], dex: [9, 16], con: [12, pr], cha: [7, 16] },
  paramander: { str: [10, 18.00], int: [14, pr], wis: [10, 16], dex: [9, 18], con: [8, 18], cha: [8, 18] },
  fantra: { str: [11, 18.00], int: [9, 18], wis: [13, pr], dex: [10, 18], con: [11, 18], cha: [9, 18] },
  illrigger: { str: [9, 18.00], int: [13, pr], wis: [12, pr], dex: [9, 18], con: [10, 18], cha: [7, 18] },
  arrikhan: { str: [10, 18.00], int: [9, 18], wis: [13, pr], dex: [9, 18], con: [10, 18], cha: [6, 15] }
};
export const ALIGN = { myrikhan: "neutral good", garath: "chaotic good", lyan: "lawful neutral", paramander: "neutral", fantra: "chaotic neutral", illrigger: "lawful evil", arrikhan: "neutral evil" };
export const ALIGN_RE = { myrikhan: /^(neutral good|ng)$/i, garath: /^(chaotic good|cg)$/i, lyan: /^(lawful neutral|ln)$/i, paramander: /^((true )?neutral|n|tn)$/i,
  fantra: /^(chaotic neutral|cn)$/i, illrigger: /^(lawful evil|le)$/i, arrikhan: /^(neutral evil|ne)$/i };
/** Character Classes Table II. */
export const GEAR = {
  myrikhan: "Armor up to chain mail quality (no heavier or bulkier); any shield; any weapons; oil yes; poison never.",
  garath: "Any armor, shield and weapons; oil yes; poison never.", lyan: "Any armor, shield and weapons; oil yes; poison never.",
  paramander: "Any armor, shield and weapons (no missile weapons by custom); oil yes; poison never.",
  fantra: "Armor up to chain mail quality; wooden shields only; any weapons; oil yes; poison never.",
  illrigger: "Any armor, shield and weapons; oil yes; poison yes.", arrikhan: "Any armor, shield and weapons; oil yes; poison yes." };
export const ARMOR_MAX_CHAIN = ["myrikhan", "fantra"];

/** Experience (minimum per level) and the step beyond the table. */
const XP = {
  myrikhan: [[0, 2501, 5501, 12001, 25001, 60001, 130001, 230001, 350001, 700001, 1050001], 350000],
  garath: [[0, 2401, 5001, 11501, 22001, 47501, 100501, 190001, 320001, 640001, 960001], 320000],
  lyan: [[0, 5001, 10001, 25001, 50001, 100001, 250001, 500001, 1000001, 1500001, 2000001, 2500001, 3000001, 3500001, 4000001, 4500001, 5000001], 500000],
  paramander: [[0, 2345, 4689, 9376, 18751, 37501, 75001, 150001, 300001, 600001, 900001], 300000],
  fantra: [[0, 2251, 4501, 7501, 15001, 35001, 50001, 125001, 225001, 350001, 700001, 1050001], 350000],
  illrigger: [[0, 2801, 6001, 15001, 45001, 75001, 115001, 165001, 225001, 300001, 400001, 800001, 1200001], 400000],
  arrikhan: [[0, 2501, 5501, 11501, 24001, 58001, 125001, 215001, 325001, 650001, 975001], 325000]
};
export const TITLES = {
  myrikhan: ["Godseye", "Godsarm", "Godsheart"], garath: ["Shroud", "Defender", "Guardian", "Keeper", "Lord's Shield", "Garath Aspirant"],
  lyan: ["Foyar", "jiFoyar", "1st Hael", "2nd Hael", "3rd Hael", "4th Hael", "5th Hael", "6th Hael", "jiHael"],
  paramander: ["Symmeter Initial", "Symmeter Medial", "Symmeter Final", "Fulcrum", "Balancer", "Libra Charge Initial", "Libra Charge Medial", "Libra Charge Final"],
  fantra: [], illrigger: ["Arch of Ruin", "Pillar of Sin", "Griefbringer", "Evilforger"], arrikhan: ["Beasteye", "Beastarm", "Beastheart"]
};
export const NAMES = { myrikhan: "Myrikhan", garath: "Garath", lyan: "Lyan", paramander: "Paramander", fantra: "Fantra", illrigger: "Illrigger", arrikhan: "Arrikhan" };
export const KEYS = Object.keys(NAMES);
export const title = (k, L) => TITLES[k][Math.max(1, L) - 1] ?? NAMES[k];

/** Spell tables. */
const rows = (from, list) => Object.fromEntries(list.map((r, i) => [from + i, r]));
export const PROG = {
  myrikhanCleric: rows(6, [[1], [2], [2, 1], [2, 2], [2, 2, 1], [3, 2, 1], [3, 3, 1], [4, 3, 2], [4, 3, 2, 1], [5, 3, 2, 1], [5, 4, 3, 2], [5, 5, 3, 3], [5, 5, 4, 4], [5, 5, 5, 5]]),
  myrikhanDruid: rows(12, [[1], [2], [2, 1], [2, 1], [3, 2, 1], [3, 2, 1], [3, 3, 2], [3, 3, 3]]),
  garath: rows(8, [[1], [2, 1], [2, 2], [3, 2, 1], [3, 2, 2], [3, 3, 2, 1], [3, 3, 3, 2], [3, 3, 3, 3]]),
  lyan: rows(3, [[1], [1], [1], [2], [2], [2, 1], [2, 1], [2, 1], [2, 2], [3, 2, 1], [3, 2, 1, 1], [4, 2, 2, 1], [4, 3, 2, 2], [5, 4, 3, 2], [6, 5, 4, 3]]),
  paramander: rows(8, [[1], [2], [2, 1], [2, 2], [3, 2, 1], [3, 2, 2], [4, 3, 2, 1], [4, 3, 2, 2], [5, 4, 3, 2, 1]]),
  fantra: rows(1, [[1], [1], [2], [3], [4, 1], [4, 1], [4, 2], [4, 3, 1], [4, 4, 2, 1], [4, 4, 3, 2], [4, 4, 4, 3], [4, 4, 4, 4]]),
  illriggerMU: rows(5, [[1], [1, 1], [2, 1], [3, 2, 1], [4, 2, 1, 1], [4, 3, 2, 1], [4, 4, 2, 2], [4, 4, 3, 2], [4, 4, 4, 3], [4, 4, 4, 3], [4, 4, 4, 4], [4, 4, 4, 4], [4, 4, 4, 4], [4, 4, 4, 4]]),
  illriggerCleric: rows(6, [[1], [1], [1], [2], [2, 1], [2, 1], [2, 2], [2, 2, 1], [3, 2, 2], [3, 2, 2], [3, 3, 2], [4, 3, 3], [4, 4, 4]]),
  arrikhanCleric: rows(7, [[1], [2], [2, 1], [2, 2, 1], [2, 2, 2], [3, 2, 2], [4, 3, 2], [4, 4, 3], [5, 4, 3], [6, 5, 4], [6, 6, 5], [6, 6, 6], [6, 6, 6], [6, 6, 6], [6, 6, 6]]),
  arrikhanDruid: rows(11, [[1], [1], [1, 1], [2, 1], [2, 1, 1], [2, 2, 1], [3, 2, 1], [3, 2, 2], [3, 3, 2], [3, 3, 2], [3, 3, 3]])
};
/** The myrikhan (and arrikhan) druid spell list. */
export const MY_DRUID = ["Detect Snares & Pits", "Entangle", "Faerie Fire", "Invisibility To Animals", "Locate Animals", "Pass Without Trace", "Predict Weather", "Purify Water",
  "Barkskin", "Charm Person Or Mammal", "Create Water", "Fire Trap", "Heat Metal", "Locate Plants", "Obscurement", "Produce Flame",
  "Call Lightning", "Cure Disease", "Fire Purge", "Neutralize Poison", "Protection From Fire", "Pyrotechnics", "Summon Insects", "Water Breathing"];

const step = n => L => Math.floor((L - 1) / n) + 1;
/** Class definitions. hp: [die, dieBonus, maxHD, afterHP]; apr: [[max, "x/y"]]; prof: [initial, every N]; nonProf. */
const D = {
  myrikhan: { hp: [6, 3, 9, 3], apr: [[6, "1/1"], [12, "3/2"], [null, "2/1"]], prof: [2, 4], np: -3, as: "cleric",
    spells: [{ list: "cleric", progression: "myrikhanCleric", wisdom: true }, { list: "druid", progression: "myrikhanDruid", wisdom: true }] },
  garath: { hp: [8, 0, 9, 2], apr: [[6, "1/1"], [12, "3/2"], [null, "2/1"]], prof: [5, 2], np: -1, spells: [{ list: "cleric", progression: "garath", wisdom: true }] },
  lyan: { hp: [12, 0, 15, 5], apr: [[7, "1/1"], [14, "3/2"], [null, "2/1"]], prof: [4, 3], np: -2, spells: [{ list: "lyan", progression: "lyan", wisdom: true }] },
  paramander: { hp: [8, 1, 9, 3], apr: [[5, "1/1"], [10, "3/2"], [15, "2/1"], [20, "5/2"], [null, "3/1"]], prof: [2, 3], np: -3,
    spells: [{ list: "paramandic", progression: "paramander", wisdom: false }],
    thiefSkills: L => Math.ceil(L / 2), thiefSkillKeys: ["ol", "ft", "ms", "hs", "hn"], noThiefRace: true },
  fantra: { hp: [10, 0, 10, 4], apr: [[7, "1/1"], [14, "3/2"], [21, "2/1"], [null, "5/2"]], prof: [3, 3], np: -2, spells: [{ list: "fantra", progression: "fantra", wisdom: true }] },
  illrigger: { hp: [10, 0, 11, 2], apr: [[6, "1/1"], [12, "3/2"], [null, "2/1"]], prof: [3, 2], np: -2,
    spells: [{ list: "magicuser", progression: "illriggerMU", wisdom: false }, { list: "cleric", progression: "illriggerCleric", wisdom: true }],
    thiefSkills: L => Math.ceil(L / 2), thiefSkillKeys: ["ol", "ft", "ms", "hs", "hn"], noThiefRace: true },
  arrikhan: { hp: [8, 1, 9, 3], apr: [[7, "1/1"], [14, "3/2"], [null, "2/1"]], prof: [2, 2], np: -3, as: "cleric", turnUndeadOffset: -2,
    spells: [{ list: "cleric", progression: "arrikhanCleric", wisdom: true }, { list: "druid", progression: "arrikhanDruid", wisdom: true }],
    thiefSkills: L => Math.ceil(L / 2), thiefSkillKeys: ["ft", "ms", "hs"], noThiefRace: true }
};
export function classDef(k) {
  const d = D[k], [die, bonus, maxHD, afterHP] = d.hp;
  const { hp, apr, prof, np, ...rest } = d;
  return {
    label: NAMES[k], source: "Dragon #106", src: "Dragon #106",
    hitDie: die, firstDice: 1, maxHD, afterHP, dieBonus: bonus, matrix: "fighter", save: "fighter",
    fighterCon: true, exceptionalStr: true, nonProf: np, attacksPerRound: apr,
    // weapons as printed; nonweapon slots as the paladin (WSG Table 1): 2, one more every 2 levels (not in the article)
    profSlots: [prof[0], 2, 1, 1, prof[1], 2],
    xp: XP[k][0], xpStep: XP[k][1], ...rest
  };
}
export const PROF = Object.fromEntries(KEYS.map(k => [k, D[k].prof]));
export const hpText = (k, L) => { const [, b, m, a] = D[k].hp; const n = Math.min(L, m); const f = n * b + Math.max(0, L - m) * a; return `${n}${f ? `+${f}` : ""}`; };

/** Combat bonuses (+1 per N levels, or per level). */
export const per = (L, n) => Math.floor((L - 1) / n) + 1;
export const ATTACK = {
  myrikhan: { fav: L => per(L, 3), vs: { key: "giant", label: "Larger-than-man-sized giant or humanoid", bonus: L => L } },
  garath: { all: L => per(L, 4) },
  lyan: { vs: { key: "chaos", label: "Chaotic creature (good, neutral or evil)", bonus: L => L } },
  arrikhan: { vs: { key: "good", label: "Good opponent (known to be good)", bonus: L => L } }
};
/** Saving throw bonus against aligned magic. */
export const SAVES = {
  myrikhan: L => `+${per(L, 3)} vs. evil magic`, garath: L => `+${per(L, 3)} vs. evil magic`, lyan: L => `+${per(L, 3)} vs. chaotic magic`,
  paramander: L => `+${2 * per(L, 5)} vs. magic of non-neutral alignments (LG, LE, CG, CE); +${per(L, 5)} vs. half-neutral (LN, NG, NE, CN)`,
  fantra: () => "", illrigger: L => `+${per(L, 3)} vs. chaotic magic`, arrikhan: L => `+${per(L, 2)} vs. good magic` };

/** Percentage abilities: [label, level -> % (or null), note]. */
export const PCTS = {
  myrikhan: [["Identify plants and animals", L => (L >= 10 ? 100 : 10 * L), "Automatic from 10th level."]],
  fantra: [["Identify plants or animals", L => (L >= 10 ? 100 : 10 * L), "Automatic from 10th level."], ["Identify pure water or nonpoisonous wild food", L => (L >= 7 ? 100 : 15 * L), "Automatic from 7th level."],
    ["Antidote neutralizes poison", L => Math.min(100, 10 * L), "In 1-4 rounds; needs proper herbs and roots and the exact nature of the poison; 2 rounds to 2 hours to make."]],
  illrigger: [], garath: [], lyan: [], paramander: [],
  arrikhan: [["Identify plants and animals", L => (L >= 10 ? 100 : 10 * L), "Automatic from 10th level."], ["Identify pure water or nonpoisonous wild food", L => (L >= 7 ? 100 : 15 * L), "Automatic from 7th level."],
    ["Called warhorse is a nightmare", L => (L >= 5 ? 5 * L : null), "From 5th level; otherwise a heavy warhorse (AC 5, HD 5+5, NE). Only two such horses in a lifetime."]]
};
/** Arrikhan Table IV: [venom, bane, toxin] %, levels 1-16. */
export const POISONS = [null, [5, null, null], [10, null, null], [15, 3, null], [20, 6, null], [25, 9, 2], [30, 12, 4], [35, 15, 6], [40, 18, 8], [45, 21, 10], [50, 24, 12],
  [55, 27, 14], [60, 30, 16], [70, 35, 18], [80, 40, 20], [90, 45, 22], [100, 50, 25]];
export const POISON_INFO = { Venom: "5-40 rounds to make; 1-4 damage a round to 4-24, unless a normal save vs. poison.", Bane: "10-100 rounds; 1-10 a round to 10-60, unless a save at −2.",
  Toxin: "2-5 hours; death in 1-4 segments unless a save at −5." };

/** Followers tables: [lo, hi, text]. */
export const FOLLOWERS = {
  myrikhan: [[1, 3, "1-4 clerics of 5th-8th level"], [4, 7, "2-8 clerics of 3rd-6th level"], [8, 12, "2-16 clerics of 2nd-5th level"], [13, 18, "2-20 clerics of 1st-3rd level"], [19, 21, "1-4 cloistered clerics of 1st-4th level"],
    [22, 24, "1-4 fighters of 5th-8th level"], [25, 28, "2-8 fighters of 3rd-6th level"], [29, 33, "2-16 fighters of 2nd-5th level"], [34, 38, "2-20 fighters of 2nd-5th level"], [39, 41, "1 ranger of 1st-4th level"],
    [42, 45, "1 myrikhan of 1st-4th level"], [46, 52, "4-40 men-at-arms, 1-6 hp each"], [53, 53, "11-30 aarakocra (one tribe)"], [54, 54, "1-2 magic-users of 5th-8th level"], [55, 55, "2-5 magic-users of 3rd-6th level"],
    [56, 56, "3-6 magic-users of 2nd-5th level"], [57, 57, "2-8 magic-users of 1st-3rd level"], [58, 58, "1-4 illusionists of 1st-4th level"], [59, 66, "1-10 unskilled persons, 1-6 hp each"], [67, 67, "1 healer of 1st-4th level"],
    [68, 69, "1-3 experienced cooks, 1-4 hp each"], [70, 71, "1 smith of 1st-6th level"], [72, 73, "1-4 carpenters of 1-6 hp each"], [74, 76, "1-4 farmers of 1-4 hp each, plus their families (one mate and 1-4 children of 1-3 hp each per farmer)"],
    [77, 78, "1 tailor of 1-4 hp"], [79, 80, "1-3 miners of 2-5 hp each"], [81, 82, "1-3 scribes of 1st-4th level"], [83, 85, "1-3 stablemen of 1-4 hp each"], [86, 88, "1-4 chambermaids of 1-2 hp each"],
    [89, 91, "1 maid/manservant of 1-4 hp"], [92, 92, "1 baku"], [93, 93, "1 dragon horse (mount)"], [94, 94, "1-4 firbolg giants"], [95, 95, "1 itinerant grim"], [96, 96, "1 moon dog"], [97, 97, "5-20 pech plus females and young"],
    [98, 98, "1 pseudodragon"], [99, 99, "1-4 NPCs of any neutral good class or subclass"], [100, 100, "DM's choice"]],
  garath: [[1, 20, "1-4 clerics of 1st level"], [21, 30, "1-2 clerics of 2nd level"], [31, 56, "1-6 0-level men-at-arms of 1-6 hp each"], [57, 76, "1-4 fighters of 1st level"], [77, 86, "1-2 fighters of 2nd level"],
    [87, 91, "1 scribe of 1st-3rd level"], [92, 96, "1 cloistered cleric of 1st-2nd level"], [97, 97, "1 pegasus (mount)"], [98, 98, "1 faerie dragon"], [99, 99, "1-3 NPCs of any chaotic good-aligned class or subclass"], [100, 100, "DM's choice"]],
  lyan: [[1, 2, "1-4 fighters of 5th-8th level"], [3, 5, "2-8 fighters of 3rd-6th level"], [6, 9, "2-16 fighters of 2nd-5th level"], [10, 14, "2-20 fighters of 1st-3rd level"], [15, 21, "4-40 0-level men-at-arms of 1-6 hp each"],
    [22, 24, "3-6 magic-users of 2nd-5th level"], [25, 28, "2-8 magic-users of 1st-3rd level"], [29, 30, "1-4 illusionists of 1st-4th level"], [31, 32, "1-2 assassins of 4th-6th level"], [33, 35, "1-4 assassins of 2nd-4th level"],
    [36, 40, "2-8 assassins of 1st-3rd level"], [41, 42, "1-3 thieves of 4th-8th level"], [43, 45, "1-6 thieves of 2nd-5th level"], [46, 49, "2-12 thieves of 1st-4th level"], [50, 55, "2-20 thieves of 1st-2nd level"],
    [56, 61, "1-12 unskilled persons of 1-6 hp each"], [62, 66, "1-12 unskilled persons of 1-4 hp each"], [67, 69, "1-12 unskilled persons of 1-8 hp each"], [70, 71, "1-3 experienced cooks of 1-4 hp each"], [72, 73, "1 smith of 1st-6th level"],
    [74, 75, "1-4 carpenters of 1-6 hp each"], [76, 78, "1-4 farmers of 1-4 hp each and their families (one mate and 1-4 children of 1-3 hp each per farmer)"], [79, 80, "1 tailor of 1-4 hp"], [81, 82, "1-3 miners of 2-5 hp each"],
    [83, 85, "1-3 scribes of 1st-4th level"], [86, 88, "1-3 stablemen of 1-4 hp each"], [89, 91, "1-4 chambermaids of 1-2 hp each"], [92, 94, "1 maid/manservant of 1-4 hp"], [95, 95, "1 pride of wemics"],
    [96, 99, "1-4 NPCs of any lawful neutral class or subclass"], [100, 100, "DM's choice"]],
  illrigger: [[1, 8, "1-10 thieves of 1st level"], [9, 14, "1-8 thieves of 1st-2nd level"], [15, 19, "1-6 thieves of 1st-4th level"], [20, 23, "1-4 thieves of 2nd-5th level"], [24, 26, "1-2 thieves of 3rd-6th level"],
    [27, 28, "1 thief of 4th-7th level"], [29, 31, "1-4 assassins of 1st-2nd level"], [32, 32, "1 assassin of 3rd-6th level"], [33, 35, "1-6 magic-users of 1st level"], [36, 37, "1-4 magic-users of 1st-2nd level"],
    [38, 38, "1-2 magic-users of 2nd-5th level"], [39, 40, "1-2 illusionists of 1st-2nd level"], [41, 41, "1 illusionist of 2nd-4th level"], [42, 46, "1-6 clerics of 1st-4th level"], [47, 49, "1-3 clerics of 2nd-5th level"],
    [50, 51, "1-2 clerics of 4th-7th level"], [52, 52, "1 cleric of 5th-8th level"], [53, 53, "1-2 cloistered clerics of 1st-4th level"], [54, 61, "4-40 0-level men-at-arms of 1-6 hp each"], [62, 67, "1-10 fighters of 1st level"],
    [68, 72, "1-8 fighters of 1st-4th level"], [73, 76, "1-6 fighters of 2nd-5th level"], [77, 79, "1-4 fighters of 3rd-6th level"], [80, 81, "1-2 fighters of 4th-7th level"], [82, 82, "1 cavalier of 1st-6th level"],
    [83, 84, "1 hellcat or hell hound"], [85, 85, "6-24 mites"], [86, 86, "1 penanggalan"], [87, 87, "20-200 duergar plus females and young"], [88, 88, "20-200 orcs plus females and young"],
    [89, 89, "30-300 goblins plus females and young"], [90, 90, "10-100 hobgoblins plus females and young"], [91, 91, "1 blue dragon"], [92, 92, "1 ghost"], [93, 93, "1 spectre"], [94, 94, "1 wight"], [95, 95, "1 wraith"],
    [96, 96, "2 manticore"], [97, 97, "1-8 fire giants plus females and young"], [98, 98, "1-4 NPCs of any lawful evil class or subclass"], [99, 99, "Special (roll on the special subtable)"], [100, 100, "DM's choice"]],
  arrikhan: [[1, 8, "1-10 thieves of 1st level"], [9, 15, "1-8 thieves of 1st-2nd level"], [16, 21, "1-6 thieves of 1st-4th level"], [22, 26, "1-4 thieves of 2nd-5th level"], [27, 30, "1-2 thieves of 3rd-6th level"],
    [31, 33, "1 thief of 4th-7th level"], [34, 37, "1-4 assassins of 1st-2nd level"], [38, 40, "1 assassin of 3rd-6th level"], [41, 44, "1-2 magic-users of 1st level"], [45, 46, "1 illusionist of 1st level"],
    [47, 48, "1-2 clerics of 1st level"], [49, 56, "4-40 0-level men-at-arms of 1-6 hp each"], [57, 63, "1-10 fighters of 1st level"], [64, 69, "1-8 fighters of 1st-4th level"], [70, 74, "1-6 fighters of 2nd-5th level"],
    [75, 78, "1-4 fighters of 3rd-6th level"], [79, 81, "1-2 fighters of 4th-7th level"], [82, 83, "1 death dog"], [84, 85, "1 ettercap plus spiders (roll on the spider subtable once per 10 hp of the ettercap)"], [86, 87, "1 forlarren"],
    [88, 90, "20-200 grimlocks plus females and young"], [91, 92, "1-4 fomorian giants"], [93, 94, "1 night hag"], [95, 96, "1-6 wyverns"], [97, 98, "1-4 NPCs of any neutral evil-aligned class or subclass"],
    [99, 99, "Special (9th level or higher only; roll on the special subtable; reroll otherwise)"], [100, 100, "DM's choice"]]
};
export const SUBTABLES = {
  illrigger: { die: "1d12", rows: [[1, 2, "1 styx devil"], [3, 3, "1-3 abishai (any color)"], [4, 4, "1 pit fiend"], [5, 6, "1-2 horned devils"], [7, 7, "1-2 bone devils"], [8, 8, "1 ice devil"], [9, 10, "1 rakshasa"], [11, 12, "1 imp"]] },
  arrikhan: { die: "1d6", rows: [[1, 1, "1 fog giant"], [2, 2, "1 mezzodaemon"], [3, 3, "1 nycadaemon"], [4, 5, "1 skeleton warrior plus 10-29 skeletons"], [6, 6, "1 lich"]] },
  spiders: { die: "1d100", rows: [[1, 18, "10-40 tarantulas (mild)"], [19, 36, "2-40 trap-door spiders (mild)"], [37, 54, "2-8 wolf spiders (**)"], [55, 72, "2-12 lynx spiders (**)"], [73, 90, "1-6 black widow spiders (fatal)"],
    [91, 93, "1-8 giant spiders (**)"], [94, 96, "1-12 huge spiders (**)"], [97, 99, "2-20 large spiders (mild)"], [100, 100, "1-4 phase spiders (fatal)"]] }
};
/** Race of follower (d20). */
export const FOLLOWER_RACE = {
  myrikhan: [[1, 3, "elf"], [4, 5, "half-elf"], [6, 8, "gnome"], [9, 11, "human"], [12, 18, "same race as the myrikhan"], [19, 20, "halfling"]],
  lyan: [[1, 1, "elf (30%) or half-elf (70%)"], [2, 5, "dwarf"], [6, 8, "gnome"], [9, 10, "human"], [11, 14, "same race as the lyan"], [15, 17, "half-orc"], [18, 20, "halfling"]],
  illrigger: [[1, 3, "dwarf"], [4, 7, "half-orc"], [8, 8, "elf (5%), drow (75%), half-elf (20%)"], [9, 11, "human"], [12, 17, "same race as the illrigger"], [18, 18, "halfling"], [19, 20, "gnome"]]
};
/** When followers come. */
export const FOLLOWER_RULE = {
  myrikhan: "Followers come once a myrikhan of 9th level or more has built a fortress or church stronghold (still under a high priest). Roll when the base is founded and again at each new level. Followers are human 90% of the time, and all are neutral good.",
  garath: "The usual followers are the church's lower-level garaths, and at 7th level come the two fighter bodyguards. From 2nd level, check at each new level: 5% per level (5% at 2nd, 10% at 3rd, and so on). Followers are human 80% of the time, with elves and half-elves common among the rest; all are chaotic good. Garaths never build strongholds.",
  lyan: "Followers come once a lyan of 10th level or more has built an edificial church. Roll when it is founded and again at each new level. All are lawful neutral.",
  paramander: "No followers. From 9th level, apprentices, one at a time.",
  fantra: "No strongholds. From 9th level, tabaxi or atomies may follow a fantra; otherwise fantras work only with one another.",
  illrigger: "At each new level from 2nd, a cumulative 10% chance per level (10% at 2nd, 20% at 3rd, and so on). A follower never has more levels or hit dice than the illrigger; ignore such rolls. All are lawful evil. A stronghold may be built at any time.",
  arrikhan: "Once a stronghold is built (allowed at any time), a cumulative 5% chance each month. A follower never has more levels or hit dice than the arrikhan, and special followers come only from 9th level. All are neutral evil."
};

/** Attack dialog fields and bonuses (system attackRules). */
export function attackRules(k) {
  const A = ATTACK[k];
  if (!A) return null;
  return {
    dialog: () => (A.vs ? `<div class="row"><label><input type="checkbox" name="x-pl${k}"> ${A.vs.label}: +level to hit and damage</label></div>` : ""),
    bonus: ({ actor, item, level, extra }) => {
      const mods = [];
      if (A.all) mods.push({ label: `${NAMES[k]} devotion`, hit: A.all(level), dmg: A.all(level) });
      const fav = actor?.flags?.[MID]?.favorite;
      if (A.fav && item && fav && String(item.name).toLowerCase() === String(fav).toLowerCase()) mods.push({ label: "Favorite weapon", hit: A.fav(level), dmg: A.fav(level) });
      if (A.vs && extra?.[`pl${k}`]) mods.push({ label: A.vs.label.replace(/ \(.*\)$/, ""), hit: A.vs.bonus(level), dmg: A.vs.bonus(level) });
      return { mods, notes: [] };
    }
  };
}
const _classDef = classDef;
export function fullClassDef(k) { const d = _classDef(k); const ar = attackRules(k); if (ar) d.attackRules = ar; return d; }
