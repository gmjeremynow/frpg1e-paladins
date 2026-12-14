/**
 * A Plethora of Paladins (Dragon #106) for 1e FRPG (Table Edition). An optional add-on: enable or disable it in Manage Modules.
 * Registers the seven holy warrior subclasses from Christopher Wood's "A plethora of paladins" (Dragon #106, February 1986),
 * adds a Holy Warrior tab, and builds world compendia with the spells and the rules.
 */
import * as PL from "./rules.mjs";
import { renderTab } from "./sheet-tab.mjs";
import { offerImport, importCompendia } from "./compendia.mjs";

const MID = PL.MID;
let API = null;

Hooks.once("frpg1e.init", api => {
  API = api;
  if (!api.registerSpellList || !api.hideClasses) { console.error(`${MID} | needs 1e FRPG 0.40.0 or later`); return; }
  api.registerSpellList("lyan", "Lyan");
  api.registerSpellList("paramandic", "Paramandic");
  api.registerSpellList("fantra", "Fantra");
  for (const [k, t] of Object.entries(PL.PROG)) api.registerSpellProgression(k, t);
  for (const k of PL.KEYS) api.registerClass(k, PL.fullClassDef(k));
});

Hooks.once("init", () => {
  game.settings.register(MID, "compendiaVersion", { scope: "world", config: false, type: String, default: "" });
  game.settings.registerMenu(MID, "rebuild", { name: "Plethora of paladins compendia", label: "Rebuild the compendia", icon: "fa-solid fa-book",
    type: class extends foundry.applications.api.ApplicationV2 { render() { importCompendia({ confirm: true }); return this; } }, restricted: true });
  game.paladins106 = { importCompendia, rules: PL };
});

Hooks.once("ready", () => {
  if (!API?.registerSpellList) ui.notifications.error("A Plethora of Paladins needs 1e FRPG (Table Edition) 0.40.0 or later.", { permanent: true });
  else if (game.user.isGM) offerImport();
});

const strVal = a => a?.value ?? 0;   // 18/xx counts as 18 (Table III maximum 18/00)

/** Requirement notes on the Record tab. Nothing here changes the numbers. */
export function preparePaladin(sys, items = []) {
  const classes = sys.classInfo ?? [];
  const c = classes.find(x => PL.KEYS.includes(x.key));
  if (!c) return;
  const k = c.key, L = c.level ?? 1;
  const notes = sys.settingNotes ?? (sys.settingNotes = []);
  const T = `${PL.NAMES[k]} (Dragon #106)`;
  const ab = sys.abilities ?? {};
  const bad = [];
  for (const [a, [mn, mx]] of Object.entries(PL.LIMITS[k])) {
    const v = a === "str" ? strVal(ab.str) : (ab[a]?.value ?? 0);
    if (v < mn) bad.push(`${a.toUpperCase()} at least ${mn}`);
    else if (v > mx + 0.001) bad.push(`${a.toUpperCase()} at most ${mx}`);
  }
  if (bad.length) notes.push(`${T}: ability scores out of range (${bad.join(", ")}).`);
  const race = String(sys.details?.race ?? "");
  if (race && race !== "human") notes.push(`${T}: these paladin types are exclusively human.`);
  const al = String(sys.details?.alignment ?? "").trim();
  if (al && !PL.ALIGN_RE[k].test(al)) notes.push(`${T}: must be ${PL.ALIGN[k]}; a deviation makes him forevermore a normal fighter.`);
  if (classes.length > 1) notes.push(`${T}: a fighter subclass; the article gives no multi-classing.`);
  const list = Array.isArray(items) ? items : [...(items ?? [])];
  if (PL.ARMOR_MAX_CHAIN.includes(k)) for (const a of list.filter(i => i.type === "armor" && i.system?.equipped && i.system.kind !== "shield" && (i.system.baseAC ?? 10) < 5))
    notes.push(`${T}: armor up to chain mail quality only (${a.name}).`);
  if (k === "fantra") for (const a of list.filter(i => i.type === "armor" && i.system?.equipped && i.system.kind === "shield" && !/wooden/i.test(i.name)))
    notes.push(`${T}: wooden shields only (${a.name}).`);
  if (k === "myrikhan" || k === "arrikhan") {
    const allowed = new Set(PL.MY_DRUID.map(n => n.toLowerCase()));
    const off = list.filter(i => i.type === "spell" && i.system?.list === "druid" && !allowed.has(String(i.name).toLowerCase())).map(i => i.name);
    if (off.length) notes.push(`${T}: not on the ${PL.NAMES[k].toLowerCase()} druid list: ${off.join(", ")}.`);
  }
  if (k === "arrikhan" && /^halfling/.test(race) && L > 6) notes.push(`${T}: halflings cannot advance past 6th level.`);
  if (k === "illrigger" && (ab.int?.value ?? 0) < 15 && L >= 9) notes.push(`${T}: 4th level magic-user spells need intelligence 15.`);
}
Hooks.on("frpg1e.prepareCharacter", (sys, items) => preparePaladin(sys, items));
Hooks.on("renderCharacterSheet", (app, element) => renderTab(app, element));
