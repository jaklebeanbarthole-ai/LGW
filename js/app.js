/* Game engine. No server, no accounts: progress lives in this browser (localStorage). */
(function () {
  "use strict";
  const E = window.EXAM, B = window.Build;
  const $ = s => document.querySelector(s), app = $("#app");
  document.title = E.title + " – " + E.subtitle;
  const V = B.validate(E), Q = V.questions;
  const KEY = "examdrill:" + E.id;
  const TIME = Object.assign({ blitz: 20, nightmare: 12 }, E.timing || {});
  const RANKS = E.ranks || [[0, "Newcomer"], [150, "Revisor"], [400, "Analyst"], [900, "Consultant"], [1800, "Senior Manager"], [3500, "Distinction"]];
  const LEVELS = [["all", "All"], ["1", "Easy"], ["2", "Medium"], ["3", "Hard"], ["4", "Expert"]];
  const CAT = Object.fromEntries(E.categories.map(c => [c.id, c]));

  /* ---------- state ---------- */
  let S = { box: {}, xp: 0, best: 0, pr: 0, n: 0, pl: 0, pf: 0, tw: 0, nw: 0, ds: 0, dl: "", hints: false, dif: "all", ach: {} };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const day = (off = 0) => new Date(Date.now() + off * 864e5).toLocaleDateString("en-CA");
  const streak = () => (S.dl === day() || S.dl === day(-1) ? S.ds : 0);
  const mastered = L => L.filter(q => (S.box[q.id] ?? -1) >= 3).length;
  const lvQ = () => Q.filter(q => S.dif === "all" || q.lv === +S.dif);
  let R = null, TI = null;
  const clr = () => { clearInterval(TI); TI = null; };

  function rank() {
    let r = RANKS[0], n = null;
    RANKS.forEach((x, i) => { if (S.xp >= x[0]) { r = x; n = RANKS[i + 1]; } });
    return { name: r[1], pct: n ? (S.xp - r[0]) / (n[0] - r[0]) * 100 : 100 };
  }
  const stars = () => "⭐".repeat(Math.min(S.pr, 5)) + (S.pr > 5 ? "×" + S.pr : "");

  const BD = [
    ["first", "🎯", "First Answer", "Get 1 answer right", s => s.n >= 1],
    ["n100", "💯", "Centurion", "100 correct answers", s => s.n >= 100],
    ["n500", "📚", "Scholar", "500 correct answers", s => s.n >= 500],
    ["st10", "🔥", "On a Roll", "10 in a row", s => s.best >= 10],
    ["st25", "⚡", "Unstoppable", "25 in a row", s => s.best >= 25],
    ["pf1", "✨", "Flawless", "A perfect round", s => s.pf >= 1],
    ["pf5", "👑", "Perfectionist", "5 perfect rounds", s => s.pf >= 5],
    ["ds3", "📅", "Regular", "3-day daily streak", s => s.ds >= 3],
    ["ds7", "🗓️", "Week of Revision", "7-day daily streak", s => s.ds >= 7],
    ["tw", "⏱️", "Beat the Clock", "8+/10 in Timed Blitz", s => s.tw >= 1],
    ["nw", "💀", "Survivor", "10+ correct in Nightmare", s => s.nw >= 1],
    ["pr1", "⭐", "Reborn", "Prestige once", s => s.pr >= 1],
    ["m50", "📘", "Half Way", "Master half the questions", s => mastered(Q) >= Q.length / 2],
    ["m100", "🧠", "Exam Ready", "Master every question", s => mastered(Q) >= Q.length]
  ];
  function toast(t) { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 3500); }
  function chk() { BD.forEach(([id, ic, n, d, f]) => { if (!S.ach[id] && f(S)) { S.ach[id] = 1; toast(ic + " Badge unlocked: " + n); } }); }

  /* ---------- views ---------- */
  function header() {
    const r = rank();
    return `<div class="top"><div><h1>${E.title}</h1><p class="sub">${E.subtitle}</p></div><div class="pills"><span class="pill">${stars()} <b>${r.name}</b></span><span class="pill">XP <b>${S.xp}</b></span><span class="pill">Best streak <b>${S.best}</b></span><span class="pill">Daily streak <b>${streak()}</b></span></div></div><div class="bar"><i style="width:${r.pct}%"></i></div>`;
  }

  function menu() {
    clr(); R = null;
    const pool = lvQ(), tot = mastered(pool), miss = Q.filter(q => S.box[q.id] === 0).length;
    const last = RANKS[RANKS.length - 1][0];
    const modeBtn = (k, name, desc, ids) => `<button class="mode" data-m="${k}"><b>${name}</b><small>${desc}</small><div class="bar"><i style="width:${ids.length ? mastered(ids) / ids.length * 100 : 0}%"></i></div><small>${k === "miss" ? miss + " to review" : mastered(ids) + "/" + ids.length + " mastered"}</small></button>`;
    app.innerHTML = header()
      + (V.errors.length ? `<div class="err"><b>Question data problems:</b><br>${V.errors.slice(0, 5).join("<br>")}</div>` : "")
      + `<div class="card"><b>Mastery: ${tot}/${pool.length} questions</b> <span class="tag">(mastered after 3 right answers in a row)</span><div class="bar"><i style="width:${pool.length ? tot / pool.length * 100 : 0}%"></i></div></div>`
      + `<div class="grid">${modeBtn("all", "Mixed Gauntlet", "Everything, weakest questions first", pool)}${E.categories.map(c => modeBtn(c.id, c.name, c.desc, pool.filter(q => q.cat === c.id))).join("")}${modeBtn("miss", "Review Misses", "Only what you have got wrong", [])}</div>`
      + `<div class="grid"><button class="mode" id="dly"><b>📅 Daily Challenge</b><small>Same 10 each day · +10 XP per correct · daily streak ${streak()}</small></button><button class="mode" id="tbm"><b>⏱️ Timed Blitz</b><small>10 questions · ${TIME.blitz}s each · 1.5× XP</small></button><button class="mode" id="nmm"><b>💀 Nightmare</b><small>20 questions · ${TIME.nightmare}s · 3 lives · no hints · 2× XP</small></button><button class="mode" id="nts"><b>📝 Revision Notes</b><small>Figures table and quick summary</small></button></div>`
      + `<div class="card"><b>Difficulty</b> <span class="tag">(harder tiers pay more XP)</span><div class="chips">${LEVELS.map(([k, n]) => `<button class="chip ${S.dif === k ? "on" : ""}" data-d="${k}">${n} · ${k === "all" ? Q.length : Q.filter(q => q.lv == k).length}</button>`).join("")}</div></div>`
      + (S.xp >= last ? `<p class="row"><button class="go" id="pre">⭐ Prestige now (top rank reached)</button></p>` : `<p class="tag row">Reach ${RANKS[RANKS.length - 1][1]} (${last} XP) to Prestige: +10% XP and a streak shield per star (max 3).</p>`)
      + `<div class="row"><button class="ghost" id="hnt">💡 Hints: ${S.hints ? "ON" : "OFF"}</button><button class="ghost" id="bdg">🏅 Badges ${Object.keys(S.ach).length}/${BD.length}</button><button class="ghost" id="bak">💾 Backup / restore</button><button class="ghost" id="reset">Reset progress</button></div>`
      + `<footer>Progress is saved in this browser only. Use Backup to move it between devices.</footer>`;
    app.querySelectorAll("[data-m]").forEach(b => b.onclick = () => start(b.dataset.m));
    app.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { S.dif = b.dataset.d; save(); menu(); });
    $("#dly").onclick = daily; $("#tbm").onclick = () => special("blitz"); $("#nmm").onclick = () => special("nightmare"); $("#nts").onclick = notes;
    $("#hnt").onclick = () => { S.hints = !S.hints; save(); menu(); }; $("#bdg").onclick = badges; $("#bak").onclick = backup;
    $("#reset").onclick = () => { if (confirm("Reset XP and mastery? (Prestige stars are kept)")) { S.xp = 0; S.box = {}; save(); menu(); } };
    if ($("#pre")) $("#pre").onclick = () => { if (confirm("Prestige? XP and mastery reset. You keep your stars and gain permanent bonuses.")) { S.pr++; S.xp = 0; S.box = {}; chk(); save(); menu(); } };
  }

  function notes() {
    const T = E.table;
    const tbl = T ? `<div class="scroll"><table><tr><th></th>${T.years.map(y => `<th>${y}</th>`).join("")}</tr>${T.rows.map(r => `<tr><td>${r.label}</td>${r.vals.map(v => `<td class="${r.key ? "k" : ""}">${B.fmt(v, r)}</td>`).join("")}</tr>`).join("")}</table></div><p class="tag">Highlighted rows are the figures to memorise.</p>` : "";
    app.innerHTML = header() + `<div class="card"><h2>Key figures</h2>${tbl}</div>` + (E.notes || []).map(n => `<div class="card"><h2>${n.title}</h2><ul class="n">${n.items.map(i => `<li>${i}</li>`).join("")}</ul></div>`).join("") + `<button class="go" id="bk">Back</button>`;
    $("#bk").onclick = menu;
  }

  function badges() {
    app.innerHTML = header() + `<div class="card"><h2>🏅 Badges ${Object.keys(S.ach).length}/${BD.length}</h2><div class="grid">${BD.map(([id, ic, n, d]) => `<div class="card badge ${S.ach[id] ? "got" : ""}"><b>${S.ach[id] ? ic : "🔒"} ${n}</b><br><small class="tag">${d}</small></div>`).join("")}</div><button class="go" id="bk">Back</button></div>`;
    $("#bk").onclick = menu;
  }

  function backup() {
    app.innerHTML = header() + `<div class="card"><h2>Backup / restore</h2><p class="tag">Copy this code to save your progress, or paste a code below to restore it (for example on your phone).</p><textarea class="in" id="out" readonly>${JSON.stringify(S)}</textarea><button class="ghost" id="cp">Copy</button><p><b>Restore</b></p><textarea class="in" id="inp" placeholder="Paste a progress code here"></textarea><button class="go" id="rs">Restore</button> <button class="ghost" id="bk">Back</button></div>`;
    $("#cp").onclick = () => { $("#out").select(); try { navigator.clipboard.writeText($("#out").value); } catch (e) { document.execCommand("copy"); } toast("Copied"); };
    $("#rs").onclick = () => { try { const o = JSON.parse($("#inp").value); if (typeof o !== "object" || !o || typeof o.box !== "object") throw 0; S = Object.assign(S, o); save(); toast("Progress restored"); menu(); } catch (e) { alert("That does not look like a valid progress code."); } };
    $("#bk").onclick = menu;
  }

  /* ---------- rounds ---------- */
  function draw(mode, n) {
    let pool = lvQ().filter(q => mode === "all" || (mode === "miss" ? S.box[q.id] === 0 : q.cat === mode)), out = [];
    while (out.length < n && pool.length) {
      const w = pool.map(q => { const b = S.box[q.id]; return b === undefined ? 6 : [8, 4, 2, 1, .3][b]; });
      let r = Math.random() * w.reduce((a, b) => a + b, 0), i = 0;
      while (r > w[i] && i < w.length - 1) { r -= w[i]; i++; }
      out.push(pool.splice(i, 1)[0]);
    }
    return out;
  }
  const newRound = (qs, mode, extra) => Object.assign({ qs, i: 0, score: 0, streak: 0, miss: [], mode, shield: Math.min(S.pr, 3), lives: 0, timed: false }, extra);
  function start(mode) {
    const qs = draw(mode, 10);
    if (!qs.length) { alert(mode === "miss" ? "Nothing to review yet. Go get some wrong first!" : "No questions at this difficulty in that topic. Try another difficulty."); return; }
    R = newRound(qs, mode); show();
  }
  function special(k) {
    const nm = k === "nightmare", qs = draw("all", nm ? 20 : 10);
    if (!qs.length) { alert("No questions at this difficulty."); return; }
    R = newRound(qs, k, { timed: true, sec: TIME[k], lives: nm ? 3 : 0, nm, shield: 0 }); show();
  }
  function daily() {
    const d = day();
    if (S.dl === d) return alert("You already did today’s daily. Come back tomorrow!");
    const seed = +d.replace(/-/g, ""); let a = seed;
    const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    B.setRng(rnd);
    const qs = B.sh(Q).slice(0, 10).map(q => { const d0 = q.f(); return Object.assign({}, q, { f: () => d0 }); });
    B.setRng(null);
    R = newRound(qs, "daily", { date: d, shield: 0 }); show();
  }

  const hintFor = d => {
    if (d.hint) return d.hint;
    const a = String(d.a).replace(/<[^>]*>/g, "");
    if (a === "True" || a === "False") return "Check the exact wording against your case study; one detail is usually altered.";
    if (/^[£~\d]/.test(a)) return "Picture the figures table in your revision notes.";
    return "The answer starts with “" + a[0] + "”.";
  };
  const modeName = m => m === "all" ? "Mixed Gauntlet" : m === "miss" ? "Review Misses" : m === "daily" ? "Daily Challenge" : m === "blitz" ? "Timed Blitz" : m === "nightmare" ? "Nightmare" : CAT[m].name;

  function show() {
    clr();
    if (R.i >= R.qs.length) return done();
    const q = R.qs[R.i], d = q.f(); R.cur = { q, d, ans: false }; R.hinted = false;
    app.innerHTML = header() + `<div class="card"><div class="tag">${modeName(R.mode)} · ${R.i + 1}/${R.qs.length} · streak ${R.streak}${R.nm ? " · " + "❤️".repeat(R.lives) : ""}</div><div class="bar"><i style="width:${R.i / R.qs.length * 100}%"></i></div>${R.timed ? '<div class="bar t"><i id="tm" style="width:100%"></i></div>' : ""}<div class="q">${d.q}</div><div id="opts">${d.o.map((o, i) => `<button class="opt" data-i="${i}"><span class="l">${"ABCD"[i]}</span><span>${o}</span></button>`).join("")}</div><div id="fb">${S.hints && !R.nm ? '<button class="ghost" id="hint">💡 Hint (−30% XP)</button>' : ""}</div></div><p><button class="ghost" id="quit">Quit round</button></p>`;
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => answer(+b.dataset.i));
    $("#quit").onclick = menu;
    if ($("#hint")) $("#hint").onclick = () => { R.hinted = true; $("#fb").innerHTML = `<div class="ex">💡 ${hintFor(d)}</div>`; };
    if (R.timed) { const t0 = Date.now(), ms = R.sec * 1000; TI = setInterval(() => { const left = ms - (Date.now() - t0), e = $("#tm"); if (e) e.style.width = Math.max(0, left / ms * 100) + "%"; if (left <= 0) { clr(); answer(-1); } }, 100); }
  }

  function answer(i) {
    if (!R || !R.cur || R.cur.ans) return; R.cur.ans = true; clr();
    const { q, d } = R.cur, ok = i >= 0 && d.o[i] === d.a; let note = "";
    app.querySelectorAll(".opt").forEach((b, j) => { b.disabled = true; if (d.o[j] === d.a) b.classList.add("ok"); else if (j === i) b.classList.add("no"); });
    if (ok) {
      const b = S.box[q.id]; S.box[q.id] = Math.min(4, (b ?? 0) + 1);
      R.score++; R.streak++; S.n++; S.best = Math.max(S.best, R.streak);
      const g = (10 + Math.min(R.streak, 5)) * (.8 + .2 * q.lv) * (R.mode === "blitz" ? 1.5 : R.nm ? 2 : 1) * (R.hinted ? .7 : 1) * (1 + .1 * S.pr);
      S.xp += Math.round(g);
    } else {
      S.box[q.id] = 0; R.miss.push(d);
      if (R.shield > 0 && R.streak > 0) { R.shield--; note = " Streak shield used."; } else R.streak = 0;
      if (R.lives) { R.lives--; if (!R.lives) R.qs.length = R.i + 1; }
      if (i < 0) note = " Time’s up." + note;
    }
    chk(); save();
    const last = R.i + 1 >= R.qs.length;
    $("#fb").innerHTML = `<div class="ex ${ok ? "g" : "r"}"><b>${ok ? "Correct!" : "Not quite."}</b>${note} ${d.ex || ""}</div><button class="go" id="nx">${last ? "Finish" : "Next"}</button>`;
    $("#nx").onclick = () => { R.i++; show(); }; $("#nx").focus();
  }

  function done() {
    const p = R.score / R.qs.length; S.pl++;
    if (R.score === R.qs.length) { S.pf++; S.xp += 25; }
    if (R.mode === "blitz" && R.score >= 8) S.tw = 1;
    if (R.nm && R.score >= 10) S.nw = 1;
    if (R.mode === "daily") { S.xp += R.score * 10; S.ds = S.dl === day(-1) ? S.ds + 1 : 1; S.dl = R.date; }
    chk(); save();
    app.innerHTML = header() + `<div class="card"><div class="tag">Round complete</div><div class="q">${R.score}/${R.qs.length} ${p === 1 ? "– flawless! (+25 XP)" : p >= .7 ? "– solid work" : "– keep drilling, repetition wins"}</div>${R.miss.length ? "<b>Review these:</b>" + R.miss.map(d => `<div class="ex">${d.q.replace(/<br>/g, " ")}<br><b>Answer: ${d.a}</b> ${d.ex ? "– " + d.ex : ""}</div>`).join("") : ""}<button class="go" id="again">Another round</button> <button class="ghost" id="home">Menu</button></div>`;
    const m = R.mode; $("#again").onclick = () => (m === "daily" ? menu() : m === "blitz" || m === "nightmare" ? special(m) : start(m)); $("#home").onclick = menu;
  }

  document.addEventListener("keydown", e => {
    if (!R || !R.cur || /TEXTAREA|INPUT/.test(e.target.tagName)) return;
    if (!R.cur.ans) { const k = "abcd".indexOf(e.key.toLowerCase()), n = +e.key - 1, i = k >= 0 ? k : n; if (i >= 0 && i < R.cur.d.o.length) answer(i); }
    else if (e.key === "Enter") { const b = $("#nx"); if (b && document.activeElement !== b) b.click(); }
  });

  if (V.errors.length) console.warn("Question data problems:", V.errors);
  menu();
})();
