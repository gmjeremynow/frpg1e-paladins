/** Holy Warrior tab on the character and NPC sheets for the seven Dragon #106 paladin types. */
import * as PL from "./rules.mjs";
import { TEXT } from "./text.mjs";

const MID = PL.MID;
const esc = s => (globalThis.foundry?.utils?.escapeHTML ? foundry.utils.escapeHTML(String(s ?? "")) : String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]));
const box = (title, body) => `<div class="box"><h3 class="box-title">${title}</h3>${body}</div>`;
const flag = (actor, k) => actor.getFlag?.(MID, k) ?? actor.flags?.[MID]?.[k];
const cls = actor => (actor.system.classInfo ?? []).find(x => PL.KEYS.includes(x.key));

export function renderTab(app, element) {
  const root = element instanceof HTMLElement ? element : element?.[0] ?? app.element;
  const actor = app.actor ?? app.document;
  if (!root || !actor || !["character", "npc"].includes(actor.type)) return;
  const tabs = root.querySelector(".sheet-tabs"), scroll = root.querySelector(".tab-scroll");
  root.querySelector(".tab-body[data-tab='paladins106']")?.remove();
  tabs?.querySelector("[data-tab='paladins106']")?.remove();
  const html = tabHTML(actor);
  if (!tabs || !scroll || !html) return;
  const btn = document.createElement("button");
  btn.type = "button"; btn.dataset.action = "sheetTab"; btn.dataset.tab = "paladins106"; btn.textContent = PL.NAMES[cls(actor).key];
  tabs.append(btn);
  const sec = document.createElement("section");
  sec.className = "tab-body pl-tab"; sec.dataset.tab = "paladins106"; sec.innerHTML = html;
  scroll.append(sec);
  if (app._tab === "paladins106") { btn.classList.add("active"); sec.classList.add("active"); }
  sec.querySelector("[name='pl-fav']")?.addEventListener("change", ev => actor.setFlag(MID, "favorite", ev.currentTarget.value));
  sec.querySelectorAll("[data-pl-pct]").forEach(b => b.addEventListener("click", () => rollPct(actor, Number(b.dataset.plPct))));
  sec.querySelectorAll("[data-pl-poison]").forEach(b => b.addEventListener("click", () => rollPoison(actor, b.dataset.plPoison)));
  sec.querySelector("[data-pl='follower']")?.addEventListener("click", () => rollFollower(actor));
  sec.querySelector("[data-pl='assassinate']")?.addEventListener("click", async () => {
    const R = await import("/systems/frpg1e/module/rolls.mjs");
    R.rollAssassination?.(actor, { level: cls(actor).level });
  });
}

/** The tab's HTML, or "" when the actor has none of the seven classes. */
export function tabHTML(actor) {
  const c = cls(actor);
  if (!c) return "";
  const k = c.key, L = Math.max(1, c.level ?? 1);
  const def = PL.classDef(k);
  const apr = def.attacksPerRound.find(([m]) => L <= (m ?? Infinity))[1];
  const [w0, n] = PL.PROF[k];
  const out = [];
  const A = PL.ATTACK[k];
  const combat = [];
  if (A?.all) combat.push(`+${A.all(L)} to hit and damage with any weapon (added to every attack).`);
  if (A?.fav) combat.push(`+${A.fav(L)} to hit and damage with the favorite weapon type.`);
  if (A?.vs) combat.push(`+${L} to hit and damage against: ${A.vs.label.toLowerCase()} (tick it in the attack dialog).`);
  out.push(box(`${PL.NAMES[k]} ${L}: ${esc(PL.title(k, L))} <span class="hint">(${PL.SRC}; ${PL.ALIGN[k]})</span>`, `
    <table class="pl-table">
      <tr><th>Hit dice</th><td>${PL.hpText(k, L)} (d${def.hitDie}${def.dieBonus ? `+${def.dieBonus} a level` : ""})</td><td class="hint">${def.maxHD} dice, then ${def.afterHP} hit points a level.</td></tr>
      <tr><th>Melee attacks</th><td>${apr}</td><td class="hint">Fighter attack and saving throw tables.</td></tr>
      <tr><th>Weapons</th><td>${w0 + Math.floor((L - 1) / n)}</td><td class="hint">${w0} at first, 1 more every ${n} levels; ${def.nonProf} non-proficient.</td></tr>
      ${PL.SAVES[k](L) ? `<tr><th>Saving throws</th><td colspan="2">${PL.SAVES[k](L)} (not applied automatically).</td></tr>` : ""}
      ${combat.length ? `<tr><th>Combat</th><td colspan="2">${combat.join(" ")}</td></tr>` : ""}
      <tr><th>Gear</th><td colspan="2" class="hint">${PL.GEAR[k]}</td></tr>
    </table>
    ${k === "myrikhan" ? favSelect(actor) : ""}`));
  const pcts = (PL.PCTS[k] ?? []).map(([label, f, note], i) => {
    const v = f(L);
    return v === null ? "" : `<tr><th>${label}</th><td><strong>${v}%</strong></td><td>${v < 100 ? `<button type="button" data-pl-pct="${i}"><i class="fa-solid fa-dice-d20"></i> Roll</button>` : ""}</td><td class="hint">${note}</td></tr>`;
  }).join("");
  let extra = "";
  if (k === "arrikhan") {
    const p = PL.POISONS[Math.min(16, L)];
    extra += `<p>${["Venom", "Bane", "Toxin"].map((t, i) => p[i] ? `<button type="button" data-pl-poison="${t}">${t} ${p[i]}%</button>` : "").join(" ")} <span class="hint">One dose; the result is known only when the concoction time has passed.</span></p>`;
  }
  if (k === "illrigger") extra += `<p><button type="button" data-pl="assassinate"><i class="fa-solid fa-skull"></i> Assassination</button> <span class="hint">On the assassins' table, after surprising an opponent.</span></p>`;
  if (pcts || extra) out.push(box("Rolls", `${pcts ? `<table class="pl-table">${pcts}</table>` : ""}${extra}`));
  const lines = TEXT[k].abilities.map((t, i) => `<li>${t}</li>`).join("");
  out.push(box("Special abilities", `<ol class="pl-list">${lines}</ol>`));
  out.push(box("Strictures", `<ol class="pl-list">${TEXT[k].strictures.map(t => `<li>${t}</li>`).join("")}</ol>`));
  out.push(box("Followers", `<p class="hint">${PL.FOLLOWER_RULE[k]}</p>${PL.FOLLOWERS[k] ? `<button type="button" data-pl="follower"><i class="fa-solid fa-users"></i> Roll a follower</button>` : ""}`));
  return out.join("");
}

function favSelect(actor) {
  const fav = flag(actor, "favorite") ?? "";
  const ws = [...new Set([...(actor.items ?? [])].filter(i => i.type === "weapon").map(i => i.name))];
  if (fav && !ws.includes(fav)) ws.unshift(fav);
  return `<p><label>Favorite weapon <select name="pl-fav"><option value="">—</option>${ws.map(w => `<option ${w === fav ? "selected" : ""}>${esc(w)}</option>`).join("")}</select></label>
    <span class="hint">Chosen at 1st level: every weapon of that type gets the bonus.</span></p>`;
}

async function card(actor, title, sub, rolls, lines) {
  return ChatMessage.create({ speaker: ChatMessage.getSpeaker({ actor }), rolls,
    content: `<div class="frpg1e-card"><header class="card-head"><div><div class="card-title">${esc(actor.name)}: ${esc(title)}</div><div class="card-sub">${esc(sub)}</div></div></header>${lines.map(l => `<p>${l}</p>`).join("")}</div>` });
}
async function rollPct(actor, i) {
  const c = cls(actor); const [label, f, note] = PL.PCTS[c.key][i]; const v = f(c.level);
  const r = await new Roll("1d100").evaluate();
  return card(actor, label, `${v}%`, [r], [`<strong>${r.total}</strong>: ${r.total <= v ? "Success" : "Failure"}.`, note]);
}
async function rollPoison(actor, t) {
  const c = cls(actor); const v = PL.POISONS[Math.min(16, c.level)][["Venom", "Bane", "Toxin"].indexOf(t)];
  const r = await new Roll("1d100").evaluate();
  return ChatMessage.create({ speaker: ChatMessage.getSpeaker({ actor }), rolls: [r], whisper: ChatMessage.getWhisperRecipients("GM"),
    content: `<div class="frpg1e-card"><div class="card-title">${esc(actor.name)}: ${t} (${v}%)</div><p><strong>${r.total}</strong>: ${r.total <= v ? "Potent" : "Useless"} (DM only; the arrikhan learns it when the concoction time has passed).</p><p class="hint">${PL.POISON_INFO[t]}</p></div>` });
}
const pick = (rows, n) => rows.find(([lo, hi]) => n >= lo && n <= hi)?.[2] ?? "—";
export async function rollFollower(actor) {
  const c = cls(actor); const k = c.key;
  const rolls = [], lines = [];
  const r = await new Roll("1d100").evaluate(); rolls.push(r);
  let res = pick(PL.FOLLOWERS[k], r.total);
  lines.push(`<strong>${r.total}</strong>: ${res}`);
  if (/^Special/.test(res) && PL.SUBTABLES[k] && !(k === "arrikhan" && c.level < 9)) {
    const s = await new Roll(PL.SUBTABLES[k].die).evaluate(); rolls.push(s);
    lines.push(`Special (${s.total}): ${pick(PL.SUBTABLES[k].rows, s.total)}`);
  }
  if (/ettercap/.test(res)) {
    const s = await new Roll("1d100").evaluate(); rolls.push(s);
    lines.push(`Spiders (${s.total}, one roll per 10 hp of the ettercap): ${pick(PL.SUBTABLES.spiders.rows, s.total)}`);
  }
  if (PL.FOLLOWER_RACE[k]) {
    const s = await new Roll("1d20").evaluate(); rolls.push(s);
    lines.push(`Race, if needed (${s.total}): ${pick(PL.FOLLOWER_RACE[k], s.total)}`);
  }
  lines.push("Followers never have more levels or hit dice than the character where the article says so; disregard such results.");
  return card(actor, "Follower", `${PL.NAMES[k]} Table III`, rolls, lines);
}
