/* Question builder. You should never need to edit this file when a new exam arrives.
   It turns the data in questions.js into playable questions. */
(function (root) {
  "use strict";
  let rng = Math.random;
  const setRng = f => { rng = f || Math.random; };
  const sh = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (n, a) => sh(a).slice(0, n);
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const uniq = a => [...new Set(a)];

  function fmt(v, r) {
    let n = r.dec ? v.toFixed(r.dec) : String(Math.round(v));
    n = n.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (r.pre || "") + n + (r.suf || "");
  }

  function build(E) {
    const Q = [];
    const add = (key, cat, lv, f) => Q.push({ id: hash(cat + "|" + key), cat, lv, f });
    const lvOf = (x, d) => (x >= 1 && x <= 4 ? x : d);

    /* 1. Multiple choice: mcq[cat] = [[question, correct, [3 wrong], explanation, hint, level], ...] */
    for (const cat in E.mcq || {}) E.mcq[cat].forEach(([q, a, w, ex, hint, lv]) =>
      add(q, cat, lvOf(lv, 2), () => ({ q, o: sh(uniq([a, ...w])), a, ex, hint })));

    /* 2. True / false: tf[cat] = [[statement, true?, explanation, hint, level], ...] */
    for (const cat in E.tf || {}) E.tf[cat].forEach(([s, t, ex, hint, lv]) =>
      add(s, cat, lvOf(lv, 1), () => ({ q: "True or false?<br><b>" + s + "</b>", o: ["True", "False"], a: t ? "True" : "False", ex, hint })));

    /* 3. Matching groups: both directions (clue to name, name to clue) */
    (E.pairs || []).forEach(g => {
      if (g.items.length < 3) throw new Error("Pair group needs 3+ items: " + g.ask);
      g.items.forEach(([name, clue, ex, hint, lv]) => {
        const others = g.items.filter(x => x[0] !== name);
        add("fwd|" + g.ask + "|" + name, g.cat, lvOf(lv, 2), () => ({ q: g.ask + "<br><b>" + clue + "</b>", o: sh([name, ...pick(3, others.map(x => x[0]))]), a: name, ex: ex || "", hint }));
        add("back|" + g.back + "|" + name, g.cat, Math.min(4, lvOf(lv, 2) + 1), () => ({ q: g.back.replace("{name}", "<b>" + name + "</b>"), o: sh([clue, ...pick(3, others.map(x => x[1]))]), a: clue, ex: ex || "", hint }));
      });
    });

    /* 4. Spot the Fake: each false statement becomes a question beside two true ones */
    (E.fake || []).forEach(f => f.false.forEach(bad =>
      add(f.topic + "|" + bad, "fake", lvOf(f.lv, 2), () => {
        const o = sh([...pick(2, f.true), bad]);
        return { q: "These statements are about <b>" + f.topic + "</b>. One has been tampered with. Which one?", o, a: bad, ex: f.ex || ("The true version: " + f.true.join("; ") + "."), hint: "Compare each one with the exact figures and facts in the case study." };
      })));

    /* 5. Figures table: generated questions for every row */
    const T = E.table;
    if (T) T.rows.forEach(r => {
      const Y = T.years, last = r.vals.length - 1;
      const line = r.label + ": " + Y.map((y, k) => y + " = " + fmt(r.vals[k], r)).join(", ") + ".";
      r.vals.forEach((v, i) => {
        const lvl = r.key && i === last ? 1 : i === last ? 2 : 3;
        add("val|" + r.id + "|" + Y[i], "figs", lvl, () => {
          const others = r.vals.filter((x, k) => k !== i && x !== v), cand = new Set(others);
          for (let k = 1; k <= 4; k++) [1, -1].forEach(s => { const x = +(v + s * k * r.step).toFixed(3); if (x > 0 && (r.max == null || x <= r.max) && x !== v) cand.add(x); });
          const w = pick(3, [...cand]);
          return { q: "What was <b>" + r.label + "</b> in <b>" + Y[i] + "</b>?", o: sh([fmt(v, r), ...w.map(x => fmt(x, r))]), a: fmt(v, r), ex: line, hint: "Picture the figures table. This figure " + (r.vals[last] < r.vals[0] ? "fell" : "rose") + " over the three years." };
        });
        if (r.vals.filter(x => x === v).length === 1)
          add("yr|" + r.id + "|" + Y[i], "figs", lvl === 1 ? 2 : lvl, () => ({ q: "In which year was <b>" + r.label + "</b> <b>" + fmt(v, r) + "</b>?", o: Y.map(String), a: String(Y[i]), ex: line, hint: "This figure " + (r.vals[last] < r.vals[0] ? "fell" : "rose") + " year on year." }));
      });
      add("chg|" + r.id, "figs", r.key ? 2 : 3, () => {
        const a = r.vals[0], b = r.vals[last], up = b > a;
        const A = fmt(a, r), B = fmt(b, r), M = fmt(r.vals[1], r);
        const ans = (up ? "Rose" : "Fell") + " from " + A + " to " + B;
        const w = [(up ? "Fell" : "Rose") + " from " + A + " to " + B, (up ? "Rose" : "Fell") + " from " + A + " to " + M, "Stayed roughly the same"];
        return { q: "Between " + Y[0] + " and " + Y[last] + ", what happened to <b>" + r.label + "</b>?", o: sh(uniq([ans, ...w])), a: ans, ex: line, hint: "Check the direction, and make sure you used " + Y[last] + ", not " + Y[1] + "." };
      });
    });
    return Q;
  }

  /* Sanity check used by the app (console) and by check.js */
  function validate(E) {
    const errors = [], Q = build(E), seen = new Set();
    Q.forEach(q => {
      if (seen.has(q.id)) errors.push("Duplicate question (two questions are too alike): " + q.f().q);
      seen.add(q.id);
      if (!E.categories.some(c => c.id === q.cat)) errors.push("Unknown category '" + q.cat + "'");
      for (let k = 0; k < 8; k++) {
        const d = q.f();
        if (!d.o.includes(d.a)) errors.push("Answer missing from options: " + d.q);
        if (new Set(d.o).size !== d.o.length) errors.push("Duplicate options: " + d.q);
        if (d.o.length < 2) errors.push("Too few options: " + d.q);
      }
    });
    return { errors: uniq(errors), count: Q.length, questions: Q };
  }

  const api = { build, validate, setRng, sh, pick, fmt };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Build = api;
})(typeof window !== "undefined" ? window : globalThis);
