/* ===== JavaScript: how the website works ===== */
/* ---- State (saved in this browser now; becomes a Django database later) ---- */

// Shortcut: find one element on the page
const $ = (s) => document.querySelector(s);

// Makes typed text safe to show (stops it running as HTML)
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

// Today's date, like 2026-12-24
const today = () => new Date().toISOString().slice(0, 10);

// Empty progress for a new student: XP, passed lessons, scores
const blank = () => ({
  xp: 0,
  lp: { py: [], fs: [] },
  uq: { py: [], fs: [] },
  up: { py: [], fs: [] },
  seen: [],
  log: {},
  scores: [],
  asg: {},
});

// S = progress, KEY = where it is saved, USER = who is logged in
let S = blank(),
  KEY = null,
  USER = null;

// Save progress in the browser
const save = () => {
  try {
    if (KEY) localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};

// Count today's activity, then save
const touch = () => {
  S.log[today()] = (S.log[today()] || 0) + 1;
  save();
};

// Which screen is open now
let view = "dash",
  cur = { c: 0, p: -1, att: null, msg: "" },
  ex = null,
  timer = null;

// Level names and badge XP targets
const ranks = ["Newbie", "Explorer", "Coder", "Builder", "Wizard"],
  badgeList = [
    ["🏆", 100],
    ["🚀", 250],
    ["🌟", 500],
  ];

/* ---- Unlock rules ---- */

// UNLOCK RULES: group lessons into units
const units = (c) => {
  const m = [];
  c.lessons.forEach((l, i) => {
    let u = m.find((x) => x.n === l.u);
    if (!u) {
      u = { n: l.u, i: [] };
      m.push(u);
    }
    u.i.push(i);
  });
  return m;
};

// Which unit is a lesson in?
const uOf = (c, i) => units(c).findIndex((u) => u.i.includes(i));

// Has this lesson been passed?
const lp = (c, i) => S.lp[c.id].includes(i);

// Is the unit unlocked?
const unitOpen = (c, u) => u === 0 || S.up[c.id].includes(u - 1);

// Is the lesson unlocked?
const lessonOpen = (c, i) => {
  const u = uOf(c, i);
  return unitOpen(c, u) && (i === units(c)[u].i[0] || lp(c, i - 1));
};

// Is the unit quiz unlocked?
const quizOpen = (c, u) => unitOpen(c, u) && units(c)[u].i.every((i) => lp(c, i));

// Is the unit exam unlocked?
const examOpen = (c, u) => quizOpen(c, u) && S.uq[c.id].includes(u);

// Course progress as a percentage
const pct = (c) =>
  Math.round(
    ((S.lp[c.id].length + S.up[c.id].length) / (c.lessons.length + units(c).length)) *
      100,
  );

// Find where the student stopped
function resume(c) {
  const us = units(c);
  for (let u = 0; u < us.length; u++) {
    if (S.up[c.id].includes(u)) continue;
    const l = us[u].i.find((i) => !lp(c, i));
    return l !== undefined ? l : "U" + u;
  }
  return -1;
}

// Message explaining why something is locked
function gate(c, p) {
  if (p === -1) return "";
  if (typeof p === "number")
    return lessonOpen(c, p)
      ? ""
      : unitOpen(c, uOf(c, p))
        ? "Pass the quiz of the previous lesson first."
        : "Pass the previous unit's quiz and exam first.";
  const m = /^([UQE])(\d+)$/.exec(p),
    u = +m[2];
  if (!unitOpen(c, u)) return "Pass the previous unit's exam first.";
  if (!quizOpen(c, u)) return "Pass every lesson quiz in this unit first.";
  if (m[1] === "E" && !examOpen(c, u)) return "Pass the unit quiz first.";
  return "";
}

/* ---- Question pools: unseen questions come first, so a retry is never the same set ---- */

// QUIZZES: collect questions from lessons
const poolOf = (c, idx) =>
  idx.flatMap((i) =>
    c.lessons[i].quiz.map((q, k) => ({
      id: c.id + ":" + i + ":" + k,
      q: q[0],
      o: q[1],
      a: q[2],
    })),
  );

// Shuffle a list
const shuf = (a) => a.slice().sort(() => Math.random() - 0.5);

// Build a quiz, using unseen questions first
function mk(k, pool, n) {
  const qs = shuf(pool.filter((q) => !S.seen.includes(q.id)))
    .concat(shuf(pool.filter((q) => S.seen.includes(q.id))))
    .slice(0, Math.min(n, pool.length));
  qs.forEach((q) => {
    if (!S.seen.includes(q.id)) S.seen.push(q.id);
  });
  save();
  return { k, qs, ans: [], res: null };
}

// Start a lesson quiz, unit quiz or exam
function newAtt(c, p) {
  if (typeof p === "number" && p >= 0) return mk("L", poolOf(c, [p]), 5);
  const m = /^([QE])(\d+)$/.exec(String(p));
  return m ? mk(m[1], poolOf(c, units(c)[+m[2]].i), m[1] === "E" ? 8 : 6) : null;
}

/* ---- Views ---- */

// SCREENS: activity for the last 7 days
function week() {
  const a = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10);
    a.push([d, S.log[d] || 0]);
  }
  return a;
}

// Level, XP bar and badges box
function xpHTML() {
  const lv = Math.floor(S.xp / 100) + 1,
    into = S.xp % 100,
    wk = week(),
    n = wk.filter((w) => w[1]).length;
  return `<section class="xp"><h2>Level ${lv} <span class="lvl">${ranks[Math.min(lv - 1, 4)]}</span></h2><div class="bar"><span style="width:${into}%"></span></div><div class="meta">${into} / 100 XP to level ${lv + 1}</div><div class="badges">${badgeList.map((b) => `<span class="${S.xp >= b[1] ? "" : "lock"}" title="${b[1]} XP">${b[0]}</span>`).join("")}</div><div class="wk">${wk.map((w) => `<i class="${w[1] ? "on" : ""}" title="${w[0]}"></i>`).join("")}</div><div class="meta">Studied ${n} of the last 7 days</div></section>`;
}

// Home page
function dash() {
  const h = new Date().getHours();
  return `<header class="top"><div><h1>${h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"}, ${esc(USER.name.split(" ")[0])}</h1><p class="sub">${new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</p></div>${whoHTML()}</header>
  <div class="layout"><section class="sec-h"><h2>My courses</h2><div class="cards">${COURSES.map(
    (c, i) => `
   <article class="card"><div class="banner" style="--c:${c.color}"><span>${c.icon}</span></div>
   <div class="body"><h3><a data-a="open" data-c="${i}">${c.name}</a></h3><div class="code">${c.code} &middot; ${units(c).length} units &middot; ${c.lessons.length} lessons</div>
   <div class="prog"><span style="width:${pct(c)}%"></span></div><div class="code">${pct(c)}% complete</div></div>
   <div class="tools"><a data-a="open" data-c="${i}" data-p="-1">Contents</a><a data-a="open" data-c="${i}">Continue</a><a data-a="exams">Exams</a></div></article>`,
  ).join("")}</div></section>
  <aside class="side">${xpHTML()}
   <section><h2>To do</h2><ul>${COURSES.map((c, i) => {
     const r = resume(c);
     const t =
       r === -1
         ? "Course complete 🎉"
         : typeof r === "number"
           ? `Lesson ${r + 1}: ${c.lessons[r].t}`
           : `Unit ${+r.slice(1) + 1} review: quiz and exam`;
     return `<li><span class="dot" style="background:${c.color}"></span><div><a data-a="open" data-c="${i}" data-p="${r}">${esc(t)}</a><div class="meta">${c.code}</div></div></li>`;
   }).join("")}</ul></section>
   <section><h2>Coming up</h2><ul>${COURSES.map((c) => `<li><div><a data-a="exams">Mock exam: ${c.name}</a><div class="meta">${c.code} &middot; timed, 5 minutes</div></div></li>`).join("")}</ul></section>
   <section><h2>Recent feedback</h2><ul>${
     S.scores.length
       ? S.scores
           .slice(-3)
           .reverse()
           .map(
             (s) =>
               `<li><div><strong>${esc(s.l)}</strong></div><span class="grade">${s.s}/${s.n}</span></li>`,
           )
           .join("")
       : '<li class="meta">Finish a quiz to see your scores here.</li>'
   }</ul></section>
  </aside></div>`;
}

// Questions for the mock exam
function qHTML(qs, r) {
  return qs
    .map(
      (q, i) =>
        `<div class="q"><p>${i + 1}. ${esc(q[0])}</p>${q[1]
          .map((o, k) => {
            const cls = r ? (k === q[2] ? "good" : r.a[i] === k ? "bad" : "") : "";
            return `<label class="${cls}"><input type="radio" name="q${i}" value="${k}" ${r && r.a[i] === k ? "checked" : ""} ${r ? "disabled" : ""}> ${esc(o)}</label>`;
          })
          .join("")}</div>`,
    )
    .join("");
}

// Questions for lesson and unit quizzes
function testBlock(a) {
  const r = a.res;
  return (
    `<div id="quiz"></div>` +
    a.qs
      .map((q, i) => {
        const sel = a.ans[i];
        return `<div class="q"><p>${i + 1}. ${esc(q.q)}</p>${q.o.map((o, k) => `<label class="${sel === undefined ? "" : k === q.a ? "good" : k === sel ? "bad" : ""}"><input type="radio" name="q${i}" value="${k}" ${sel !== undefined ? "disabled" : ""} ${sel === k ? "checked" : ""}> ${esc(o)}</label>`).join("")}</div>`;
      })
      .join("") +
    (r
      ? `<div class="res">${r.pass ? "✅ Passed" : "❌ Not passed yet"}: ${r.s} / ${r.n} correct (you need ${r.need}).</div>${r.pass ? "" : `<button class="btn pri" data-a="retry">Try again with new questions</button>`}`
      : `<button class="btn pri" data-a="submitTest">Check my answers</button>`)
  );
}

// Lesson text, code examples and tips
function learnHTML(L) {
  const P = Array.isArray(L.learn) ? L.learn : [L.learn];
  return (
    P.map((x) =>
      typeof x === "string"
        ? `<p>${esc(x)}</p>`
        : x.h
          ? `<h3>${esc(x.h)}</h3>`
          : x.c
            ? `<pre>${esc(x.c)}</pre>`
            : `<div class="tip">💡 ${esc(x.tip)}</div>`,
    ).join("") + (L.code ? `<pre>${esc(L.code)}</pre>` : "")
  );
}

// One full lesson page
function lessonHTML(C, p) {
  const L = C.lessons[p],
    a = cur.att,
    u = uOf(C, p),
    us = units(C)[u],
    last = p === us.i[us.i.length - 1],
    pass = lp(C, p);
  return `<p class="meta">${esc(L.u)}</p><h2>Lesson ${p + 1}: ${esc(L.t)}</h2>${learnHTML(L)}
  ${L.qa ? `<h3>❓ Questions and answers</h3>${L.qa.map((q) => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}` : ""}
  ${L.ex ? `<h3>💻 Coding exercises</h3>${L.ex.map((e) => `<details><summary>${esc(e[0])}</summary><pre>${esc(e[1])}</pre></details>`).join("")}` : ""}
  <h3>🛠️ Project idea</h3>${L.proj.map((x) => `<div class="proj"><span>🛠️</span>${esc(x)}</div>`).join("")}
  <h3>🎯 Lesson quiz</h3><p class="meta">Pass this quiz to unlock the next ${last ? "step (unit review)" : "lesson"}. 5 questions each time, and they change every attempt.</p>${a ? testBlock(a) : ""}
  <div class="nextrow">${p > 0 && uOf(C, p - 1) === u ? `<button class="btn" data-a="open" data-c="${cur.c}" data-p="${p - 1}">← Previous</button>` : "<span></span>"}${pass ? `<button class="btn pri" data-a="open" data-c="${cur.c}" data-p="${last ? "U" + u : p + 1}">${last ? "Unit review →" : "Next lesson →"}</button>` : `<span class="meta">Pass the quiz to continue</span>`}</div>`;
}

// Unit review, assignment, unit quiz and exam
function unitHTML(C, p) {
  const k = p[0],
    u = +p.slice(1),
    us = units(C)[u],
    a = cur.att,
    sub = S.asg[C.id + ":" + u];
  if (k === "Q" || k === "E")
    return `<p class="meta">${esc(us.n)}</p><h2>${k === "Q" ? "📝 Unit quiz" : "🎓 Unit exam"}</h2><p class="meta">${k === "Q" ? "Pass mark: 60%." : "Pass mark: 70%. Pass this exam to unlock the next unit."} Questions come from every lesson in this unit and change on each attempt.</p>${a ? testBlock(a) : ""}<div class="nextrow"><button class="btn" data-a="open" data-c="${cur.c}" data-p="U${u}">← Unit review</button>${a && a.res && a.res.pass ? `<button class="btn pri" data-a="open" data-c="${cur.c}" data-p="U${u}">Continue →</button>` : "<span></span>"}</div>`;
  const q = S.uq[C.id].includes(u),
    e = S.up[C.id].includes(u),
    nu = units(C)[u + 1];
  return `<p class="meta">${esc(us.n)}</p><h2>Unit ${u + 1} review</h2>
  <p>Lessons passed: <strong>${us.i.filter((i) => lp(C, i)).length} / ${us.i.length}</strong></p>
  <h3>📌 Assignment</h3><p>${esc((C.asg || [])[u] || "Write a short program that uses what you learned in this unit, and paste it here.")}</p>
  <textarea id="asg" rows="6" placeholder="Paste your code or answer here">${esc(sub ? sub.t : "")}</textarea>
  <p><button class="btn pri" data-a="saveAsg" data-u="${u}">${sub ? "Update submission" : "Submit assignment"}</button> ${sub ? `<span class="meta">Submitted on ${sub.d}</span>` : ""}</p>
  <h3>📝 Unit quiz</h3><p class="meta">${q ? "✅ Passed" : quizOpen(C, u) ? "Ready." : "🔒 Pass every lesson quiz first."}</p>${quizOpen(C, u) && !q ? `<button class="btn pri" data-a="open" data-c="${cur.c}" data-p="Q${u}">Start unit quiz</button>` : ""}${q ? `<button class="btn" data-a="open" data-c="${cur.c}" data-p="Q${u}">Practise again</button>` : ""}
  <h3>🎓 Unit exam</h3><p class="meta">${e ? "✅ Passed" : examOpen(C, u) ? "Ready." : "🔒 Pass the unit quiz first."}</p>${examOpen(C, u) && !e ? `<button class="btn pri" data-a="open" data-c="${cur.c}" data-p="E${u}">Start unit exam</button>` : ""}
  ${e ? `<div class="res">🎉 Unit ${u + 1} complete! ${nu ? "Unit " + (u + 2) + " is now unlocked." : "You finished the course."}</div>${nu ? `<button class="btn pri" data-a="open" data-c="${cur.c}" data-p="${nu.i[0]}">Start Unit ${u + 2} →</button>` : ""}` : ""}`;
}

// Course page with the contents menu
function courseV() {
  const C = COURSES[cur.c],
    us = units(C),
    p = cur.p;
  let toc = "";
  us.forEach((u, ui) => {
    toc += `<div class="toc-u">${esc(u.n)} ${S.up[C.id].includes(ui) ? "✅" : ""}</div>`;
    u.i.forEach((i) => {
      toc += `<button class="les ${p === i ? "on" : ""}" data-a="open" data-c="${cur.c}" data-p="${i}">${lp(C, i) ? "✅" : lessonOpen(C, i) ? "▫️" : "🔒"} ${i + 1}. ${esc(C.lessons[i].t)}</button>`;
    });
    toc += `<button class="les ${["U", "Q", "E"].some((x) => p === x + ui) ? "on" : ""}" data-a="open" data-c="${cur.c}" data-p="U${ui}">${S.up[C.id].includes(ui) ? "✅" : quizOpen(C, ui) ? "📝" : "🔒"} Unit ${ui + 1} review</button>`;
  });
  const msg = cur.msg ? `<div class="res">${esc(cur.msg)}</div>` : "";
  const right =
    p === -1
      ? `<h2>📖 ${C.name}</h2><p>This course works like a book. Each lesson explains one topic in detail, then gives a short quiz. Pass the lesson quiz (60%) to unlock the next lesson. After the last lesson of a unit, you do the unit assignment, a unit quiz and a unit exam (70%). Passing the exam unlocks the next unit. If you do not pass, you get new questions from the same topics.</p><button class="btn pri" data-a="open" data-c="${cur.c}">Continue where I stopped</button>`
      : typeof p === "number"
        ? lessonHTML(C, p)
        : unitHTML(C, p);
  return `<header class="top"><div><h1>${C.icon} ${C.name}</h1><p class="sub">${C.code} &middot; ${pct(C)}% complete</p></div></header><div class="cl"><div class="box"><h2>📖 Contents</h2>${toc}</div><div class="box pg">${msg}${right}</div></div>`;
}

// Made-up students for the instructor screen
const SAMPLE = [
  ["Aarav Sharma", 78, 6, 86, 5, "Today"],
  ["Sita Rai", 64, 5, 79, 4, "Yesterday"],
  ["Bikash Thapa", 41, 3, 68, 2, "2 days ago"],
  ["Anita Gurung", 92, 7, 91, 6, "Today"],
  ["Rohan Karki", 23, 1, 52, 1, "6 days ago"],
  ["Priya Shrestha", 55, 4, 74, 3, "Today"],
  ["Dipesh Limbu", 12, 0, 0, 0, "12 days ago"],
];

// Instructor screen
function teachV() {
  const tu = COURSES.reduce((t, c) => t + units(c).length, 0);
  const me = [
    USER.name + " (you)",
    Math.round(COURSES.reduce((t, c) => t + pct(c), 0) / COURSES.length),
    week().filter((w) => w[1]).length,
    S.scores.length
      ? Math.round(S.scores.reduce((t, s) => t + (s.s / s.n) * 100, 0) / S.scores.length)
      : 0,
    Object.keys(S.asg).length,
    S.scores.length ? "Today" : "Not started",
  ];
  const rows = [me].concat(SAMPLE),
    flag = (r) =>
      r[2] === 0 || (r[3] < 60 && r[3] > 0) || r[1] < 20
        ? ["Needs help", "bad"]
        : r[2] <= 3
          ? ["Slow", "mid"]
          : ["On track", "ok"];
  const act = rows.filter((r) => r[2] > 0).length,
    avg = Math.round(rows.reduce((t, r) => t + r[1], 0) / rows.length),
    help = rows.filter((r) => flag(r)[1] === "bad").length,
    as = rows.reduce((t, r) => t + r[4], 0);
  return `<header class="top"><div><h1>👩‍🏫 Instructor view</h1><p class="sub">Progress, weekly activity, scores and assignments for every student</p></div></header>
  <div class="cl" style="grid-template-columns:1fr"><div class="res">Demo data: the first row is you and updates as you study. The other students are sample data. After Django, every registered student appears here automatically from the database.</div>
  <div class="kpis"><div class="kpi"><b>${rows.length}</b>Students</div><div class="kpi"><b>${act}</b>Active this week</div><div class="kpi"><b>${avg}%</b>Average progress</div><div class="kpi"><b>${help}</b>Need help</div><div class="kpi"><b>${as}</b>Assignments submitted</div></div>
  <div class="box" style="overflow:auto"><table><thead><tr><th>Student</th><th>Progress</th><th>Days studied this week</th><th>Average quiz score</th><th>Assignments (of ${tu})</th><th>Last active</th><th>Status</th></tr></thead><tbody>${rows
    .map((r) => {
      const f = flag(r);
      return `<tr><td><strong>${esc(r[0])}</strong></td><td><div class="prog" style="margin:0;min-width:90px"><span style="width:${r[1]}%"></span></div>${r[1]}%</td><td>${r[2]} / 7</td><td>${r[3]}%</td><td>${r[4]}</td><td>${esc(r[5])}</td><td><span class="tag ${f[1]}">${f[0]}</span></td></tr>`;
    })
    .join("")}</tbody></table></div></div>`;
}

// Exams screen
function examsV() {
  if (ex && !ex.res)
    return `<header class="top"><div><h1>📝 ${COURSES[ex.c].name} – mock exam</h1><p class="sub">Answer all questions before time runs out.</p></div><div class="timer" id="timer"></div></header><div class="cl" style="grid-template-columns:1fr"><div class="box">${qHTML(ex.qs)}<button class="btn pri" data-a="submitExam">Finish exam</button></div></div>`;
  if (ex && ex.res)
    return `<header class="top"><div><h1>📝 Exam result</h1></div></header><div class="cl" style="grid-template-columns:1fr"><div class="box"><div class="res">You scored ${ex.res.s} / ${ex.qs.length} (+${ex.res.s * 15} XP)</div>${qHTML(ex.qs, ex.res)}<button class="btn pri" data-a="exams">Back to exams</button></div></div>`;
  return `<header class="top"><div><h1>📝 Exams</h1><p class="sub">Timed mock exams (practice, any time).</p></div></header><div class="cl" style="grid-template-columns:1fr">${COURSES.map((c, i) => `<div class="box"><h2>${c.icon} ${c.name}</h2><button class="btn pri" data-a="startExam" data-c="${i}">Start mock exam (5 min)</button><p class="meta">Unit quizzes and unit exams are inside each course, after the lessons.</p></div>`).join("")}</div>`;
}
/* ---- Games: word scramble, code puzzle, predict the output ---- */

// GAMES: words and hints for Word scramble
const WORDS = [
  ["print", "Shows text on the screen"],
  ["string", "Text inside quotes"],
  ["integer", "A whole number type"],
  ["boolean", "Either True or False"],
  ["function", "Reusable block made with def"],
  ["dictionary", "Stores key and value pairs"],
  ["variable", "A named box for a value"],
  ["comment", "Starts with # and is ignored"],
  ["append", "Adds an item to the end of a list"],
  ["return", "Sends a value back from a function"],
  ["range", "Makes a sequence of numbers for loops"],
  ["tuple", "Like a list but cannot be changed"],
  ["input", "Asks the user to type something"],
  ["float", "A number with a decimal point"],
  ["indent", "Spaces at the start of a line inside a block"],
];

// Code lines for Code puzzle
const PUZ = [
  ["Print 1 to 3", ["for i in range(1, 4):", "    print(i)"]],
  [
    "Grade checker",
    ["mark = 72", "if mark >= 50:", "    print('Pass')", "else:", "    print('Fail')"],
  ],
  ["Add function", ["def add(a, b):", "    return a + b", "print(add(2, 3))"]],
  ["Countdown", ["n = 3", "while n > 0:", "    print(n)", "    n -= 1", "print('Go!')"]],
  [
    "Count letters",
    [
      "counts = {}",
      "for ch in 'banana':",
      "    counts[ch] = counts.get(ch, 0) + 1",
      "print(counts)",
    ],
  ],
  [
    "Even numbers",
    ["nums = [1, 2, 3, 4]", "for n in nums:", "    if n % 2 == 0:", "        print(n)"],
  ],
];

// Predict-the-output questions
const OUT = [
  ["What does print(2 + 3 * 2) show?", ["10", "8", "7"], 1],
  ["What does print('ab' * 2) show?", ["abab", "ab2", "Error"], 0],
  ["What does print(10 // 3) show?", ["3.33", "3", "1"], 1],
  ["What does print(len([4, 8, 15])) show?", ["2", "3", "15"], 1],
  ["x = 5, then x += 2, then print(x). What shows?", ["52", "7", "5"], 1],
  ["What does print('python'[::-1]) show?", ["python", "nohtyp", "pyth"], 1],
  ["What does print(7 % 3) show?", ["1", "2", "0"], 0],
  ["What does print(bool(0)) show?", ["True", "False", "0"], 1],
];

// Missions for Pattern lab
const MISS = [
  ["Make a triangle with 5 rows", "tri", 5],
  ["Make a pyramid with 4 rows", "pyramid", 4],
  ["Make a square of size 3", "square", 3],
  ["Make a countdown triangle with 6 rows", "down", 6],
  ["Make a pyramid with 6 rows", "pyramid", 6],
];

// Draw the pattern with symbols
const pat = (sh, n, s) => {
  const r = [];
  for (let i = 1; i <= n; i++)
    r.push(
      sh === "tri"
        ? s.repeat(i)
        : sh === "down"
          ? s.repeat(n - i + 1)
          : sh === "square"
            ? s.repeat(n)
            : "\u3000".repeat(n - i) + s.repeat(2 * i - 1),
    );
  return r.join("\n");
};

// Show the Python code for that pattern
const patCode = (sh, n, s) =>
  sh === "tri"
    ? `for i in range(1, ${n + 1}):\n    print('${s}' * i)`
    : sh === "down"
      ? `for i in range(${n}, 0, -1):\n    print('${s}' * i)`
      : sh === "square"
        ? `for i in range(${n}):\n    print('${s}' * ${n})`
        : `n = ${n}\nfor i in range(1, n + 1):\n    print(' ' * (n - i) + '${s}' * (2 * i - 1))`;

// Current game and chosen level
let G = { m: "menu" };
let LV = 0;

// Sample table for SQL Detective
const TBL =
  "students\nid | name   | city       | marks\n1  | Aarav  | Biratnagar | 78\n2  | Sita   | Dharan     | 64\n3  | Bikash | Biratnagar | 41\n4  | Anita  | Itahari    | 92\n5  | Rohan  | Biratnagar | 23";

// More output questions (medium and hard)
OUT.push(
  [
    "What does print([x*x for x in range(4)]) show?",
    ["[0, 1, 4, 9]", "[1, 4, 9, 16]", "[0, 1, 2, 3]"],
    0,
    1,
  ],
  ["d = {'a': 1}. What does print(d.get('b', 5)) show?", ["5", "None", "KeyError"], 0, 1],
  ["What does print('a,b,c'.split(',')[1]) show?", ["b", "a,b", "c"], 0, 1],
  [
    "What does print(list(range(10, 0, -3))) show?",
    ["[10, 7, 4, 1]", "[10, 7, 4]", "[7, 4, 1]"],
    0,
    1,
  ],
  [
    "def f(n): return 1 if n <= 1 else n * f(n - 1). What is f(4)?",
    ["24", "10", "12"],
    0,
    2,
  ],
  ["What does print(0.1 + 0.2 == 0.3) show?", ["False", "True", "Error"], 0, 2],
  ["a = [1, 2]; b = a; b.append(3). What is a?", ["[1, 2, 3]", "[1, 2]", "Error"], 0, 2],
  [
    "What does print(type(5 / 2)) show?",
    ["<class 'float'>", "<class 'int'>", "<class 'str'>"],
    0,
    2,
  ],
);

// Bug Hunter questions
const BUG = [
  [
    "What is the bug?",
    [
      "The two strings need + or a comma between them",
      "input() cannot take text",
      "print must be capitalised",
    ],
    0,
    0,
    "name = input('Name: ')\nprint('Hello' name)",
  ],
  [
    "What is the bug?",
    ["The if line is missing a colon :", "age cannot be 20", "print needs two brackets"],
    0,
    0,
    "age = 20\nif age >= 18\n    print('Adult')",
  ],
  [
    "What is the bug?",
    [
      "The print line is not indented under for",
      "range(3) is invalid",
      "i is a reserved word",
    ],
    0,
    0,
    "for i in range(3):\nprint(i)",
  ],
  [
    "What is the bug?",
    [
      "Index 3 does not exist, so IndexError",
      "nums cannot hold numbers",
      "print cannot show lists",
    ],
    0,
    1,
    "nums = [1, 2, 3]\nprint(nums[3])",
  ],
  [
    "Expected 6 but it prints 3. Why?",
    [
      "total = n replaces the total; it should be total += n",
      "The list is wrong",
      "range is missing",
    ],
    0,
    1,
    "total = 0\nfor n in [1, 2, 3]:\n    total = n\nprint(total)",
  ],
  [
    "This crashes. Why?",
    [
      "add prints but returns None, so x + 1 fails",
      "add needs three parameters",
      "x is a reserved word",
    ],
    0,
    1,
    "def add(a, b):\n    print(a + b)\nx = add(2, 3)\nprint(x + 1)",
  ],
  [
    "inc() crashes with UnboundLocalError. Fix?",
    ["Declare global count inside inc()", "Rename inc", "Use while instead"],
    0,
    2,
    "count = 0\ndef inc():\n    count += 1\ninc()",
  ],
  [
    "Calls share one list between them. Why?",
    [
      "The default items=[] is created once and reused",
      "append is not allowed",
      "return must come first",
    ],
    0,
    2,
    "def f(x, items=[]):\n    items.append(x)\n    return items",
  ],
  [
    "This loop never ends. Why?",
    [
      "n jumps 1, 4, 7, 10? No: 1, 4, 7, 10 only if start is 1; with start 2 it skips 10, so use n < 10",
      "n += 3 is invalid",
      "while needs else",
    ],
    0,
    2,
    "n = 2\nwhile n != 10:\n    n += 3",
  ],
];
BUG[8][1][0] = "n goes 2, 5, 8, 11 and never equals 10; use n < 10";

// SQL Detective questions
const SQL = [
  [
    "Which query shows every column of every student?",
    ["SELECT * FROM students;", "SELECT ALL students;", "GET students;"],
    0,
    0,
    TBL,
  ],
  [
    "Which query lists only names from Biratnagar?",
    [
      "SELECT name FROM students WHERE city = 'Biratnagar';",
      "SELECT city FROM students WHERE name = 'Biratnagar';",
      "SELECT name WHERE city;",
    ],
    0,
    0,
    TBL,
  ],
  [
    "Which query counts the students?",
    ["SELECT COUNT(*) FROM students;", "SELECT SUM(*) FROM students;", "COUNT students;"],
    0,
    0,
    TBL,
  ],
  [
    "Who topped the class? Which query finds the highest marks?",
    [
      "SELECT MAX(marks) FROM students;",
      "SELECT TOP(marks) FROM students;",
      "SELECT marks FROM students MAX;",
    ],
    0,
    1,
    TBL,
  ],
  [
    "Which query sorts by marks, highest first?",
    [
      "SELECT * FROM students ORDER BY marks DESC;",
      "SELECT * FROM students SORT marks;",
      "SELECT * FROM students ORDER marks;",
    ],
    0,
    1,
    TBL,
  ],
  [
    "Which query gives students with marks above 50?",
    [
      "SELECT name FROM students WHERE marks > 50;",
      "SELECT name FROM students HAVING marks > 50 ONLY;",
      "SELECT name > 50;",
    ],
    0,
    1,
    TBL,
  ],
  [
    "Which query gives the average marks per city?",
    [
      "SELECT city, AVG(marks) FROM students GROUP BY city;",
      "SELECT city, AVG(marks) FROM students;",
      "SELECT AVG(city) GROUP marks;",
    ],
    0,
    2,
    TBL,
  ],
  [
    "Which query shows cities with more than 2 students?",
    [
      "SELECT city FROM students GROUP BY city HAVING COUNT(*) > 2;",
      "SELECT city FROM students WHERE COUNT(*) > 2;",
      "SELECT city > 2 FROM students;",
    ],
    0,
    2,
    TBL,
  ],
  [
    "Which query finds students scoring above the average?",
    [
      "SELECT name FROM students WHERE marks > (SELECT AVG(marks) FROM students);",
      "SELECT name FROM students WHERE marks > AVG(marks);",
      "SELECT name ABOVE AVG;",
    ],
    0,
    2,
    TBL,
  ],
];

// Shuffle the answer options
const mix = (a) =>
  a.map((q) => {
    const c = q[1][q[2]],
      o = shuf(q[1]);
    return [q[0], o, o.indexOf(c), q[3] || 0, q[4]];
  });
const GM = { out: mix(OUT), bug: mix(BUG), sql: mix(SQL) };
const lvPick = (g) =>
  shuf(GM[g].map((_, i) => i).filter((i) => GM[g][i][3] === LV)).slice(0, 6);

// Random question for Speed round
const spQ = () => {
  const p = COURSES.flatMap((c) => c.lessons.flatMap((l) => l.quiz));
  return p[(Math.random() * p.length) | 0];
};

// 60-second countdown for Speed round
function startSpeed() {
  const t = () => {
    const s = Math.max(0, Math.ceil((G.end - Date.now()) / 1000)),
      el = $("#sp");
    if (el) el.textContent = "⏱ " + s + "s";
    if (s === 0 && !G.over) {
      G.over = true;
      S.xp += G.sc * 5;
      touch();
      clearInterval(timer);
      render();
    }
  };
  timer = setInterval(t, 300);
}


// Game helpers: shuffle and set up a new round
const gShuf = (a) => {
  let b;
  do b = shuf(a);
  while (a.length > 1 && b.join() === a.join());
  return b;
};
const gPick = (arr, n) => shuf(arr.map((_, i) => i)).slice(0, n);
const wSet = () => {
  G.t = 0;
  G.rv = false;
  G.s = gShuf(WORDS[G.o[G.n]][0].split("")).join("");
};
const cSet = () => {
  G.pool = gShuf(PUZ[G.o[G.n]][1].map((_, i) => i));
  G.pick = [];
};

// Games screen
function gamesV() {
  const head = `<header class="top"><div><h1>🎮 Games</h1><p class="sub">Puzzles that train your coding brain. Every solved puzzle gives XP.</p></div></header>`,
    box = (h) =>
      `${head}<div class="cl" style="grid-template-columns:1fr"><div class="box pg">${h}</div></div>`,
    back = `<button class="btn" data-a="go" data-v="games">← All games</button>`,
    msg = G.msg ? `<div class="res">${esc(G.msg)}</div>` : "";
  if (G.m === "menu")
    return (
      head +
      `<div class="cl" style="grid-template-columns:1fr"><div><p><strong>Level</strong> ${["Easy", "Medium", "Hard"].map((t, i) => `<button class="btn ${LV === i ? "pri" : ""}" data-a="gLv" data-v="${i}">${t}</button>`).join(" ")} <span class="meta">Applies to Predict the output, Bug Hunter and SQL Detective</span></p><div class="cards">` +
      [
        [
          "word",
          "🔤",
          "Word scramble",
          "Unscramble Python words using the hint.",
          "#1f4e8c",
        ],
        [
          "code",
          "🧩",
          "Code puzzle",
          "Put the shuffled lines of code in the right order.",
          "#2a6f77",
        ],
        ["out", "🔮", "Predict the output", "Pick what the code will print.", "#4a5a7a"],
        [
          "lab",
          "🎨",
          "Pattern lab",
          "Create your own designs with loops and see the Python code.",
          "#6b4e2e",
        ],
        ["bug", "🐞", "Bug Hunter", "Find the hidden mistake in the code.", "#8a2f35"],
        [
          "speed",
          "⚡",
          "Speed round",
          "60 seconds. Answer as many questions as you can.",
          "#8a6a1f",
        ],
        [
          "sql",
          "🗄️",
          "SQL Detective",
          "Pick the right query for each question.",
          "#1f4e8c",
        ],
      ]
        .map(
          (g) =>
            `<article class="card"><div class="banner" style="--c:${g[4]}"><span>${g[1]}</span></div><div class="body"><h3>${g[2]}</h3><div class="code">${g[3]}</div></div><div class="tools"><a data-a="gStart" data-g="${g[0]}">Play</a></div></article>`,
        )
        .join("") +
      `</div></div></div>`
    );
  if (G.m === "speed") {
    if (G.over)
      return box(
        `<div class="res">⏱ Time is up! You answered ${G.sc} correctly (+${G.sc * 5} XP).</div><button class="btn pri" data-a="gStart" data-g="speed">Play again</button> ${back}`,
      );
    return box(
      `<p class="meta">Score ${G.sc} · <span class="timer" id="sp">⏱ 60s</span></p><h2>${esc(G.q[0])}</h2>${G.q[1].map((o, k) => `<button class="ln" data-a="sAns" data-k="${k}">${esc(o)}</button>`).join("")}<p>${back}</p>`,
    );
  }
  if (G.n >= G.o.length)
    return box(
      `${msg}<div class="res">🎉 Finished! You solved ${G.sc} of ${G.o.length}.</div><button class="btn pri" data-a="gStart" data-g="${G.m}">Play again</button> ${back}`,
    );
  const info = `<p class="meta">Question ${G.n + 1} of ${G.o.length} · Solved ${G.sc}</p>${msg}`;
  if (G.m === "word") {
    const w = WORDS[G.o[G.n]];
    if (G.rv)
      return box(
        `${info}<h2 style="color:var(--ok);letter-spacing:6px">✅ ${esc(w[0].toUpperCase())}</h2><p>💡 ${esc(w[1])}</p><p class="meta">This is the answer. Remember it, it can come in an exam.</p><button class="btn pri" data-a="wNext">Next word →</button>`,
      );
    return box(
      `${info}<h2 style="letter-spacing:6px">${esc(G.s.toUpperCase())}</h2><p>💡 Hint: ${esc(w[1])}</p><p class="meta">Tries left: ${3 - G.t}</p><input class="gin" id="wIn" autocomplete="off" placeholder="Type the word"><button class="btn pri" data-a="wCheck">Check</button> <button class="btn" data-a="wSkip">Show answer</button><p>${back}</p>`,
    );
  }
  if (G.m === "lab") {
    const m = MISS[G.o[G.n]],
      SY = ["⭐", "❤️", "🔷", "🐍", "🍕"],
      SH = [
        ["tri", "Triangle"],
        ["down", "Countdown"],
        ["pyramid", "Pyramid"],
        ["square", "Square"],
      ],
      b = (k, v, t, on) =>
        `<button class="btn ${on ? "pri" : ""}" data-a="lSet" data-k="${k}" data-v="${v}">${t}</button> `;
    return box(
      `${info}<h2>🎯 Mission: ${esc(m[0])}</h2><p class="meta">Pick a symbol, a shape and the rows. The Python code changes as you play. Be creative, then press Check mission.</p><p><strong>Symbol</strong> ${SY.map((s) => b("sym", s, s, G.sym === s)).join("")}</p><p><strong>Shape</strong> ${SH.map((h) => b("shape", h[0], h[1], G.shape === h[0])).join("")}</p><p><strong>Rows</strong> ${b("rows", "-1", "−")}<b> ${G.rows} </b>${b("rows", "1", "+")}</p><pre style="background:var(--warn);color:var(--text);font-size:22px;line-height:1.3">${esc(pat(G.shape, G.rows, G.sym))}</pre><p class="meta">Python code for your design:</p><pre>${esc(patCode(G.shape, G.rows, G.sym))}</pre><p><button class="btn pri" data-a="lCheck">Check mission</button> ${back}</p>`,
    );
  }
  if (G.m === "code") {
    const p = PUZ[G.o[G.n]],
      L = p[1];
    return box(
      `${info}<h2>${esc(p[0])}</h2><p class="meta">Tap the lines in the right order. Tap a placed line to remove it.</p><div class="drop">${G.pick.map((i, k) => `<button class="ln on" data-a="cUnpick" data-k="${k}">${esc(L[i])}</button>`).join("") || '<span class="meta">Your program goes here</span>'}</div>${G.pool
        .filter((i) => !G.pick.includes(i))
        .map(
          (i) => `<button class="ln" data-a="cPick" data-k="${i}">${esc(L[i])}</button>`,
        )
        .join(
          "",
        )}<p><button class="btn pri" data-a="cCheck">Check order</button> <button class="btn" data-a="cReset">Reset</button> ${back}</p>`,
    );
  }
  const q = GM[G.m][G.o[G.n]];
  return box(
    `${info}<h2>${esc(q[0])}</h2>${q[4] ? `<pre>${esc(q[4])}</pre>` : ""}${q[1].map((o, k) => `<button class="ln" data-a="gOut" data-k="${k}">${esc(o)}</button>`).join("")}<p>${back}</p>`,
  );
}

// Give XP for a correct game answer
const gWin = (xp) => {
  G.sc++;
  S.xp += xp;
  touch();
  confetti();
};

/* ---- Accounts: sign up, log in, profile, admin (stored in this browser; becomes Django auth later) ---- */

// ACCOUNTS: messages and the admin code
let authMsg = "",
  pMsg = "";
const ADMIN_CODE =
  "SKILLORA-ADMIN"; /* demo only: anyone reading this file can see it. Django replaces it later. */

// Read a user's XP and lessons (for admin)
const pr = (e) => {
  try {
    const p = JSON.parse(localStorage.getItem("skillora_p2_" + e) || "{}");
    return {
      xp: p.xp || 0,
      l: Object.values(p.lp || {}).reduce((t, a) => t + a.length, 0),
    };
  } catch (x) {
    return { xp: 0, l: 0 };
  }
};

// Read all accounts
const getU = () => {
  try {
    return JSON.parse(localStorage.getItem("skillora_users2") || "{}");
  } catch (e) {
    return {};
  }
};

// Save all accounts
const putU = (u) => {
  try {
    localStorage.setItem("skillora_users2", JSON.stringify(u));
  } catch (e) {}
};

// Scramble the password before saving it
const hashPw = async (p, s) => {
  try {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s + p));
    return Array.from(new Uint8Array(b))
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("");
  } catch (e) {
    let h = 5381;
    for (const c of s + p) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
    return "x" + h;
  }
};

// Password rule: 8+ characters, letters and numbers
const goodPw = (p) => p.length >= 8 && /\d/.test(p) && /[A-Za-z]/.test(p);

// Log a user in and load their progress
function enter(email) {
  USER = getU()[email];
  KEY = "skillora_p2_" + email;
  S = blank();
  try {
    const r = localStorage.getItem(KEY);
    if (r) S = Object.assign(blank(), JSON.parse(r));
  } catch (e) {}
  try {
    localStorage.setItem("skillora_session2", email);
  } catch (e) {}
  const a = $("#auth");
  if (a) a.remove();
  view = "dash";
  ex = null;
  cur = { c: 0, p: -1, att: null, msg: "" };
  G = { m: "menu" };
  render();
}

// Log in, sign up and reset forms
function showAuth(mode) {
  let a = $("#auth");
  if (!a) {
    a = document.createElement("div");
    a.id = "auth";
    a.className = "auth";
    document.body.appendChild(a);
  }
  const f = (id, l, t, x) =>
      `<label for="${id}">${l}</label><input id="${id}" type="${t}" ${x || ""}>`,
    pw = (id, l) =>
      `<label for="${id}">${l}</label><input class="pw" id="${id}" type="password" autocomplete="${mode === "login" ? "current-password" : "new-password"}">`,
    su = mode === "signup";
  const T = {
      login: "Welcome back",
      signup: "Create your account",
      reset: "Reset your password",
    }[mode],
    B = { login: "Log in", signup: "Sign up", reset: "Change password" }[mode];
  a.innerHTML = `<div class="acard"><div class="brand">Skillora</div><h2 style="text-align:center;margin:0 0 4px">${T}</h2><p class="meta" style="text-align:center;margin:0 0 6px">${su ? "Join Skillora and start learning today." : mode === "reset" ? "Demo only: a real email reset needs the back-end." : "Log in to continue your courses."}</p>${authMsg ? `<div class="res">${esc(authMsg)}</div>` : ""}${su ? f("aName", "Full name", "text", 'autocomplete="name"') : ""}${f("aEmail", "Email", "email", 'autocomplete="email"')}${su ? `<label for="aRole">I am a</label><select id="aRole"><option value="student">Student</option><option value="instructor">Instructor</option><option value="admin">Admin</option></select><div id="aCodeBox" style="display:none"><label for="aCode">Admin setup code</label><input id="aCode" type="password" autocomplete="off"></div>` : ""}${pw("aPw", mode === "reset" ? "New password" : "Password")}${su ? pw("aPw2", "Confirm password") + '<p class="meta">At least 8 characters with letters and numbers. To register as Admin you need the admin setup code.</p>' : ""}<p><button class="btn" type="button" data-a="showPw">👁 Show / hide password</button></p><div class="aerr" id="aerr"></div><button class="btn pri" id="abtn" style="width:100%;margin-top:10px" data-a="${{ login: "doLogin", signup: "doSignup", reset: "doReset" }[mode]}">${B}</button><p style="text-align:center;margin:16px 0 0">${mode === "login" ? 'New here? <a data-a="authMode" data-m="signup">Create an account</a> · <a data-a="authMode" data-m="reset">Forgot password?</a> · <a data-a="resetAll">Reset demo data</a>' : '<a data-a="authMode" data-m="login">← Back to log in</a>'}</p></div>`;
  const i = a.querySelector("input");
  if (i) i.focus();
}

// Initials for the round avatar
const ini = (n) =>
  n
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w, i, a) => (i === 0 || i === a.length - 1 ? w[0].toUpperCase() : ""))
    .join("");

// Name badge at the top
const whoHTML = () =>
  `<div class="who"><span class="av">${esc(ini(USER.name))}</span><div><strong>${esc(USER.name)}</strong><div class="meta">${USER.role}</div></div></div>`;

// Profile screen
function profileV() {
  const U = USER,
    lv = Math.floor(S.xp / 100) + 1;
  return `<header class="top"><div><h1>👤 My profile</h1><p class="sub">Your account details</p></div></header><div class="cl" style="grid-template-columns:1fr"><div class="box pg">${pMsg ? `<div class="res">${esc(pMsg)}</div>` : ""}<h3>Details</h3><p class="who"><span class="av">${esc(ini(U.name))}</span><strong>${esc(U.name)}</strong> <span class="tag ${U.role === "admin" ? "bad" : U.role === "instructor" ? "mid" : "ok"}">${U.role}</span></p><p class="meta">${esc(U.email)} · Member since ${U.created} · Level ${lv} · ${S.xp} XP</p><input class="gin" id="pName" value="${esc(U.name)}" aria-label="Full name"><button class="btn pri" data-a="saveName">Save name</button><h3>Change password</h3><input class="gin" id="pOld" type="password" placeholder="Current password"><input class="gin" id="pNew" type="password" placeholder="New password"><button class="btn pri" data-a="changePw">Change password</button><h3>Session</h3><button class="btn" data-a="logout">Log out</button></div></div>`;
}

// Admin screen
function adminV() {
  const U = getU(),
    L = Object.values(U),
    n = (r) => L.filter((u) => u.role === r).length;
  return `<header class="top"><div><h1>🛡️ Admin panel</h1><p class="sub">Manage every account on the site</p></div></header><div class="cl" style="grid-template-columns:1fr"><div class="kpis"><div class="kpi"><b>${L.length}</b>Accounts</div><div class="kpi"><b>${n("student")}</b>Students</div><div class="kpi"><b>${n("instructor")}</b>Instructors</div><div class="kpi"><b>${n("admin")}</b>Admins</div><div class="kpi"><b>${COURSES.length}</b>Courses</div><div class="kpi"><b>${COURSES.reduce((t, c) => t + c.lessons.length, 0)}</b>Lessons</div><div class="kpi"><b>${COURSES.reduce((t, c) => t + c.lessons.reduce((x, l) => x + l.quiz.length, 0), 0)}</b>Quiz questions</div></div><div class="box" style="overflow:auto"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>XP</th><th>Lessons passed</th><th>Joined</th><th></th></tr></thead><tbody>${L.map(
    (u) => {
      const me = u.email === USER.email;
      return `<tr><td><strong>${esc(u.name)}</strong></td><td>${esc(u.email)}</td><td><select data-role="${esc(u.email)}" ${me ? "disabled" : ""}>${["student", "instructor", "admin"].map((r) => `<option ${u.role === r ? "selected" : ""}>${r}</option>`).join("")}</select></td><td>${pr(u.email).xp}</td><td>${pr(u.email).l}</td><td>${u.created}</td><td>${me ? '<span class="meta">You</span>' : `<button class="btn" data-a="delUser" data-e="${esc(u.email)}">Remove</button>`}</td></tr>`;
    },
  ).join("")}</tbody></table></div></div>`;
}

/* ---- Render, nav, actions ---- */

// MENU: the side navigation buttons
function nav() {
  const role = USER ? USER.role : "student",
    items = [
      ["dash", "🏠", "Home"],
      ["py", "🐍", "Python"],
      ["fs", "🌐", "Full Stack"],
      ["games", "🎮", "Games"],
      ["exams", "📝", "Exams"],
      ["teach", "👩‍🏫", "Instructor"],
    ]
      .filter((i) => i[0] !== "teach" || role !== "student")
      .concat(role === "admin" ? [["admin", "🛡️", "Admin"]] : []);
  $("#nav").innerHTML =
    `<div class="brand">Skillora</div>` +
    items
      .map(
        (i) =>
          `<button class="${(view === "course" ? COURSES[cur.c].id : view) === i[0] ? "on" : ""}" data-a="go" data-v="${i[0]}"><span>${i[1]}</span>${i[2]}</button>`,
      )
      .join("") +
    `<button data-a="theme" style="margin-top:auto"><span>${document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙"}</span>${document.documentElement.dataset.theme === "dark" ? "Day" : "Night"}</button>` +
    `<button class="${view === "profile" ? "on" : ""}" data-a="go" data-v="profile"><span>👤</span>Profile</button><button data-a="logout"><span>🚪</span>Log out</button>`;
}

// Mock exam countdown
function startTimer() {
  const tick = () => {
    const s = Math.max(0, Math.round((ex.end - Date.now()) / 1000)),
      el = $("#timer");
    if (el)
      el.textContent = "⏱ " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    if (s === 0) act.submitExam();
  };
  timer = setInterval(tick, 500);
}

// Read the chosen exam answers
const read = (n) =>
  Array.from({ length: n }, (_, i) => {
    const r = document.querySelector(`input[name=q${i}]:checked`);
    return r ? +r.value : -1;
  });

// Draw the current screen (runs after every change)
function render(keep) {
  const y = scrollY;
  clearInterval(timer);
  if (view === "exams" && ex && !ex.res) startTimer();
  if (view === "games" && G.m === "speed" && !G.over) startSpeed();
  $("#main").innerHTML =
    view === "dash"
      ? dash()
      : view === "course"
        ? courseV()
        : view === "games"
          ? gamesV()
          : view === "profile"
            ? profileV()
            : view === "admin"
              ? adminV()
              : view === "teach"
                ? teachV()
                : examsV();
  nav();
  scrollTo(0, keep ? y : 0);
  const wi = $("#wIn");
  if (wi) wi.focus({ preventScroll: true });
}

// BUTTON ACTIONS: what happens on each click
const act = {

  // Open a menu page
  go: (d) => {
    if (d.v === "exams") {
      ex = null;
      view = "exams";
    } else if (["dash", "teach", "profile", "admin"].includes(d.v)) {
      view = d.v;
      pMsg = "";
    } else if (d.v === "games") {
      G = { m: "menu" };
      view = "games";
    } else {
      cur = { c: COURSES.findIndex((c) => c.id === d.v), p: -1, att: null, msg: "" };
      view = "course";
    }
    render();
  },

  // Open a course, lesson or unit
  open: (d) => {
    const c = +d.c,
      C = COURSES[c],
      p = d.p === undefined ? resume(C) : /^-?\d+$/.test(d.p) ? +d.p : d.p,
      g = gate(C, p);
    view = "course";
    if (g) {
      cur = { c, p: -1, att: null, msg: "🔒 " + g };
      render();
      return;
    }
    cur = { c, p, att: newAtt(C, p), msg: "" };
    if (p !== -1) touch();
    render();
  },

  // New quiz attempt
  retry: () => {
    cur.att = newAtt(COURSES[cur.c], cur.p);
    cur.msg = "";
    render();
  },

  // Mark a quiz and give XP
  submitTest: () => {
    const a = cur.att,
      C = COURSES[cur.c];
    if (!a) return;
    if (a.qs.some((_, i) => a.ans[i] === undefined)) {
      cur.msg = "Answer every question first.";
      render(true);
      return;
    }
    const s = a.qs.filter((q, i) => a.ans[i] === q.a).length,
      n = a.qs.length,
      need = Math.max(1, Math.round(n * (a.k === "E" ? 0.7 : 0.6))),
      pass = s >= need;
    a.res = { s, n, need, pass };
    cur.msg = "";
    const m = /^[QE](\d+)$/.exec(String(cur.p)),
      u = m ? +m[1] : 0;
    S.scores.push({
      l:
        C.code +
        " " +
        (a.k === "L"
          ? "lesson " + (cur.p + 1)
          : "unit " + (u + 1) + (a.k === "Q" ? " quiz" : " exam")),
      s,
      n,
    });
    S.xp += s * 10;
    if (pass) {
      if (a.k === "L" && !lp(C, cur.p)) {
        S.lp[C.id].push(cur.p);
        S.xp += 30;
      }
      if (a.k === "Q" && !S.uq[C.id].includes(u)) {
        S.uq[C.id].push(u);
        S.xp += 50;
      }
      if (a.k === "E" && !S.up[C.id].includes(u)) {
        S.up[C.id].push(u);
        S.xp += 100;
      }
      confetti();
    }
    touch();
    render(true);
  },

  // Save an assignment
  saveAsg: (d) => {
    const t = ($("#asg") || {}).value || "",
      C = COURSES[cur.c],
      k = C.id + ":" + d.u;
    if (t.trim().length < 10) {
      cur.msg = "Write or paste your solution first.";
      render(true);
      return;
    }
    if (!S.asg[k]) S.xp += 20;
    S.asg[k] = { t, d: today() };
    cur.msg = "✅ Assignment submitted (+20 XP the first time).";
    touch();
    render(true);
  },

  // Go to the exams screen
  exams: () => {
    ex = null;
    view = "exams";
    render();
  },

  // Start a 5-minute exam
  startExam: (d) => {
    const c = +d.c,
      qs = shuf(COURSES[c].lessons.flatMap((l) => l.quiz)).slice(0, 8);
    ex = { c, qs, end: Date.now() + 300000, res: null };
    view = "exams";
    render();
  },

  // Mark the exam
  submitExam: () => {
    if (!ex || ex.res) return;
    const a = read(ex.qs.length),
      s = a.filter((v, i) => v === ex.qs[i][2]).length;
    ex.res = { a, s };
    S.xp += s * 15;
    S.scores.push({ l: COURSES[ex.c].code + " mock exam", s, n: ex.qs.length });
    if (s === ex.qs.length) confetti();
    touch();
    render();
  },

  // Start a game
  gStart: (d) => {
    G = {
      m: d.g,
      sc: 0,
      n: 0,
      msg: "",
      sym: "⭐",
      shape: "tri",
      rows: 3,
      o: GM[d.g]
        ? lvPick(d.g)
        : d.g === "speed"
          ? []
          : gPick(
              { word: WORDS, code: PUZ, lab: MISS }[d.g],
              { word: 6, code: 4, lab: 4 }[d.g],
            ),
    };
    if (d.g === "speed") {
      G.end = Date.now() + 60000;
      G.over = false;
      G.q = spQ();
    }
    if (d.g === "word") wSet();
    if (d.g === "code") cSet();
    render();
  },

  // Word scramble: check the word
  wCheck: () => {
    const v = (($("#wIn") || {}).value || "").trim().toLowerCase(),
      w = WORDS[G.o[G.n]][0];
    if (v !== w) {
      G.t++;
      if (G.t >= 3) {
        G.rv = true;
        G.msg = "❌ 3 tries used. Here is the answer.";
      } else G.msg = "❌ Not yet. Tries left: " + (3 - G.t);
      render(true);
      return;
    }
    gWin(10);
    G.msg = "✅ Correct! +10 XP";
    G.n++;
    if (G.n < G.o.length) wSet();
    render(true);
  },

  // Word scramble: show the answer
  wSkip: () => {
    G.rv = true;
    G.msg = "Here is the answer.";
    render(true);
  },

  // Code puzzle: place a line
  cPick: (d) => {
    G.pick.push(+d.k);
    render(true);
  },

  // Code puzzle: remove a line
  cUnpick: (d) => {
    G.pick.splice(+d.k, 1);
    render(true);
  },

  // Code puzzle: start again
  cReset: () => {
    cSet();
    G.msg = "";
    render(true);
  },

  // Code puzzle: check the order
  cCheck: () => {
    const L = PUZ[G.o[G.n]][1];
    if (G.pick.length < L.length) {
      G.msg = "Place every line first.";
      render(true);
      return;
    }
    if (G.pick.join() !== L.map((_, i) => i).join()) {
      G.msg = "❌ Not the right order yet. Think about what runs first.";
      render(true);
      return;
    }
    gWin(15);
    G.msg = "✅ Solved! +15 XP";
    G.n++;
    if (G.n < G.o.length) cSet();
    render(true);
  },

  // Check a multiple-choice game answer
  gOut: (d) => {
    const q = GM[G.m][G.o[G.n]];
    if (+d.k === q[2]) {
      gWin(10);
      G.msg = "✅ Correct! +10 XP";
    } else G.msg = "❌ The right answer was: " + q[1][q[2]];
    G.n++;
    render(true);
  },

  // Next word
  wNext: () => {
    G.n++;
    G.msg = "";
    if (G.n < G.o.length) wSet();
    render(true);
  },

  // Pattern lab: change symbol, shape or rows
  lSet: (d) => {
    if (d.k === "rows") G.rows = Math.max(1, Math.min(9, G.rows + +d.v));
    else G[d.k] = d.v;
    render(true);
  },

  // Pattern lab: check the mission
  lCheck: () => {
    const m = MISS[G.o[G.n]];
    if (G.shape === m[1] && G.rows === m[2]) {
      gWin(20);
      G.msg = "✅ Mission done! +20 XP";
      G.n++;
    } else G.msg = "❌ Not matching the mission yet. Check the shape and the rows.";
    render(true);
  },

  // Speed round: answer
  sAns: (d) => {
    if (G.over) return;
    if (+d.k === G.q[2]) G.sc++;
    G.q = spQ();
    render(true);
  },

  // Choose Easy, Medium or Hard
  gLv: (d) => {
    LV = +d.v;
    render(true);
  },

  // Switch day and night mode
  theme: () => {
    const n = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = n;
    try {
      localStorage.setItem("skillora_theme", n);
    } catch (e) {}
    nav();
  },

  // Switch between log in, sign up and reset
  authMode: (d) => {
    authMsg = "";
    showAuth(d.m);
  },

  // Show or hide the password
  showPw: () =>
    document
      .querySelectorAll("#auth .pw")
      .forEach((i) => (i.type = i.type === "password" ? "text" : "password")),

  // Log in
  doLogin: async () => {
    const v = (id) => ($("#" + id) || {}).value || "",
      email = v("aEmail").trim().toLowerCase(),
      u = getU()[email],
      err = (m) => {
        $("#aerr").textContent = m;
      };
    if (!email || !v("aPw")) return err("Enter your email and password.");
    if (!u || u.hash !== (await hashPw(v("aPw"), u.salt)))
      return err("Incorrect email or password.");
    authMsg = "";
    enter(email);
  },

  // Create an account
  doSignup: async () => {
    const v = (id) => ($("#" + id) || {}).value || "",
      name = v("aName").trim(),
      email = v("aEmail").trim().toLowerCase(),
      p = v("aPw"),
      err = (m) => {
        $("#aerr").textContent = m;
      };
    if (name.length < 2) return err("Please enter your full name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return err("Enter a valid email address.");
    if (!goodPw(p)) return err("Password needs 8+ characters with letters and numbers.");
    if (p !== v("aPw2")) return err("The two passwords do not match.");
    if (v("aRole") === "admin" && v("aCode") !== ADMIN_CODE)
      return err("Wrong admin setup code.");
    const U = getU();
    if (U[email]) return err("This email already has an account. Please log in.");
    const salt = Math.random().toString(36).slice(2),
      first = !Object.keys(U).length;
    U[email] = {
      name,
      email,
      role: v("aRole"),
      salt,
      hash: await hashPw(p, salt),
      created: today(),
    };
    putU(U);
    authMsg = "";
    enter(email);
  },

  // Change a forgotten password
  doReset: async () => {
    const v = (id) => ($("#" + id) || {}).value || "",
      email = v("aEmail").trim().toLowerCase(),
      p = v("aPw"),
      U = getU(),
      err = (m) => {
        $("#aerr").textContent = m;
      };
    if (!U[email]) return err("No account found with this email.");
    if (!goodPw(p)) return err("Password needs 8+ characters with letters and numbers.");
    U[email].hash = await hashPw(p, U[email].salt);
    putU(U);
    authMsg = "Password changed. Please log in.";
    showAuth("login");
  },

  // Log out
  logout: () => {
    try {
      localStorage.removeItem("skillora_session2");
    } catch (e) {}
    clearInterval(timer);
    USER = null;
    KEY = null;
    S = blank();
    ex = null;
    authMsg = "You have been logged out.";
    showAuth("login");
  },

  // Save a new name
  saveName: () => {
    const n = (($("#pName") || {}).value || "").trim();
    if (n.length < 2) {
      pMsg = "Enter a valid name.";
      render(true);
      return;
    }
    const U = getU();
    U[USER.email].name = n;
    putU(U);
    USER = U[USER.email];
    pMsg = "✅ Name updated.";
    render(true);
  },

  // Change password from the profile
  changePw: async () => {
    const o = ($("#pOld") || {}).value || "",
      p = ($("#pNew") || {}).value || "",
      U = getU(),
      u = U[USER.email];
    if (u.hash !== (await hashPw(o, u.salt))) {
      pMsg = "Current password is incorrect.";
      render(true);
      return;
    }
    if (!goodPw(p)) {
      pMsg = "New password needs 8+ characters with letters and numbers.";
      render(true);
      return;
    }
    u.hash = await hashPw(p, u.salt);
    putU(U);
    pMsg = "✅ Password changed.";
    render(true);
  },

  // Admin: remove an account
  delUser: (d) => {
    if (!confirm("Remove this account and its progress?")) return;
    const U = getU();
    delete U[d.e];
    putU(U);
    try {
      localStorage.removeItem("skillora_p2_" + d.e);
    } catch (e) {}
    render(true);
  },

  // Delete all saved data
  resetAll: () => {
    if (
      !confirm("Delete ALL accounts and progress saved in this browser and start fresh?")
    )
      return;
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith("skillora_") && k !== "skillora_theme")
        .forEach((k) => localStorage.removeItem(k));
    } catch (e) {}
    authMsg = "Everything was cleared. Create a new account.";
    showAuth("signup");
  },
};

// EVENTS: run the matching action when something is clicked
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-a]");
  if (a && act[a.dataset.a]) {
    e.preventDefault();
    act[a.dataset.a](a.dataset);
  }
});

// Make the Enter key work
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.id === "wIn") act.wCheck();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.closest && e.target.closest("#auth")) {
    const b = $("#abtn");
    if (b) b.click();
  }
});

// React to dropdowns and quiz answers
document.addEventListener("change", (e) => {
  const r = e.target;
  if (r.id === "aRole") {
    const b = $("#aCodeBox");
    if (b) b.style.display = r.value === "admin" ? "block" : "none";
  }
  if (r.dataset && r.dataset.role && USER && USER.role === "admin") {
    const U = getU();
    if (U[r.dataset.role] && r.dataset.role !== USER.email) {
      U[r.dataset.role].role = r.value;
      putU(U);
      render(true);
    }
  }
});
document.addEventListener("change", (e) => {
  const r = e.target,
    m = /^q(\d+)$/.exec(r.name || ""),
    a = cur.att;
  if (!m || view !== "course" || !a || a.res) return;
  a.ans[+m[1]] = +r.value;
  render(true);
});


// Set day or night mode when the page opens
(() => {
  let t = null;
  try {
    t = localStorage.getItem("skillora_theme");
  } catch (e) {}
  if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
})();
/* ---- Fun: confetti and welcome screen ---- */

// Confetti animation
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas");
  c.width = innerWidth;
  c.height = innerHeight;
  c.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:99";
  document.body.appendChild(c);
  const g = c.getContext("2d"),
    cols = ["#1f4e8c", "#c9a24a", "#2e7d5b", "#4a5a7a", "#0f1b2d"];
  const ps = Array.from({ length: 120 }, () => ({
    x: innerWidth / 2,
    y: innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 14,
    vy: -Math.random() * 12 - 4,
    s: 5 + Math.random() * 6,
    c: cols[(Math.random() * 5) | 0],
    r: Math.random() * 6,
  }));
  let f = 0;
  (function step() {
    g.clearRect(0, 0, c.width, c.height);
    ps.forEach((p) => {
      p.vy += 0.35;
      p.x += p.vx;
      p.y += p.vy;
      p.r += 0.2;
      g.save();
      g.translate(p.x, p.y);
      g.rotate(p.r);
      g.fillStyle = p.c;
      g.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
      g.restore();
    });
    if (++f < 90) requestAnimationFrame(step);
    else c.remove();
  })();
}

// Floating icons on the welcome screen
["🐍", "🌐", "⭐", "🚀", "🧩", "🏆", "💡", "🎮"].forEach((e, i) => {
  const s = document.createElement("span");
  s.className = "fl";
  s.textContent = e;
  s.style.cssText = `left:${6 + i * 12}%;top:${i % 2 ? 18 : 70}%;animation-delay:${i * 0.7}s`;
  $("#welcome").appendChild(s);
});

// Press Start button
$("#startBtn").addEventListener("click", () => {
  $("#welcome").classList.add("hide");
  confetti();
  setTimeout(() => $("#welcome").remove(), 600);
});

// START: clear old data, then log in or show the login form
{
  try {
    Object.keys(localStorage)
      .filter(
        (k) =>
          k.startsWith("skillora_v1") ||
          k === "skillora_users" ||
          k === "skillora_session",
      )
      .forEach((k) => localStorage.removeItem(k));
  } catch (e) {}
  let ss = null;
  try {
    ss = localStorage.getItem("skillora_session2");
  } catch (e) {}
  if (ss && getU()[ss]) enter(ss);
  else showAuth("login");
}