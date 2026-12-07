/* ===== StudyPlan – Student Schedule Management System ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const COLORS = [
  ["#FFE2C6", "#B8590A"],
  ["#E3F2FD", "#2A6AA3"],
  ["#E6F5EA", "#2F7A4B"],
  ["#FFF6D6", "#8A6D0B"],
  ["#FDE7EC", "#B03A5B"],
  ["#FFF1E3", "#C2701C"],
];
const P = {
  // icon paths
  home: "M3 11l9-8 9 8v10a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1z",
  clock: "M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  grid: "M3 3h18v18H3zM3 9h18M9 3v18",
  book: "M4 4h12a4 4 0 014 4v12H8a4 4 0 01-4-4zM4 16a4 4 0 014-4h12",
  check: "M5 12l5 5L20 7",
  cal: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4",
  logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  gear: "M12 15a3 3 0 100-6 3 3 0 000 6zM19 12l2 1.5-2 3.4-2.3-1a7 7 0 01-2 1.2L14 21h-4l-.6-2.9a7 7 0 01-2-1.2l-2.3 1-2-3.4L5 12 3 10.5l2-3.4 2.3 1a7 7 0 012-1.2L10 3h4l.6 2.9a7 7 0 012 1.2l2.300-1 2 3.4z",
  bell: "M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.700 21a2 2 0 01-3.400 0",
  plus: "M12 5v14M5 12h14",
  edit: "M12 20h9M16.500 3.500a2.100 2.100 0 013 3L7 19l-4 1 1-4z",
  trash: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6",
  menu: "M3 6h18M3 12h18M3 18h18",
  l: "M15 18l-6-6 6-6",
  r: "M9 18l6-6-6-6",
  sun: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z",
};
const ico = (n) => `<i data-i="${n}"></i>`;
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const uid = () => Math.random().toString(36).slice(2, 9);
const pad = (n) => String(n).padStart(2, "0");
const iso = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const mins = (t) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const f12 = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
};
const shortDate = (d) => `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
const nowMin = () => {
  const n = new Date();
  return n.getHours() * 60 + n.getMinutes();
};
const daysFrom = (s) => Math.round((parse(s) - parse(iso(new Date()))) / 864e5);
/* Week rotation: the "anchor" remembers which rotation week (1-4) a given Monday was, so the rotation advances automatically each week. */
const mondayOf = (d) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  return addDays(x, x.getDay() === 0 ? -6 : 1 - x.getDay());
};
const weekOf = (d) => {
  const diff = Math.round((mondayOf(d) - parse(S.anchor.monday)) / (7 * 864e5));
  return ((((S.anchor.week - 1 + diff) % 4) + 4) % 4) + 1;
};
const curWeek = () => weekOf(new Date());

/* ---------- Data & storage ---------- */
const KEY = "studyplan-data-v1";
function seed() {
  const t = (n) => iso(addDays(new Date(), n));
  const subjects = [
    ["Calculus II", "MATH201", "Dr. Elena Cruz", 3, "Room 204"],
    [
      "Physics for Engineers",
      "PHYS110",
      "Prof. Marco Reyes",
      4,
      "Science Lab 3",
    ],
    ["English Composition", "ENGL101", "Ms. Hannah Lee", 3, "Room 105"],
    ["Computer Programming", "CS120", "Mr. Daniel Santos", 3, "Computer Lab 1"],
    ["World History", "HIST102", "Dr. Aisha Rahman", 2, "Room 310"],
  ].map((a, i) => ({
    id: "s" + i,
    name: a[0],
    code: a[1],
    instructor: a[2],
    units: a[3],
    room: a[4],
    ci: i,
  }));
  const rows = [
    [0, 1, "08:00", "09:30"],
    [3, 1, "10:00", "11:30"],
    [2, 1, "13:00", "14:30"],
    [1, 2, "09:00", "11:00"],
    [4, 2, "13:00", "14:30"],
    [0, 3, "08:00", "09:30"],
    [3, 3, "10:00", "11:30"],
    [2, 3, "13:00", "14:30"],
    [1, 4, "09:00", "11:00"],
    [4, 4, "13:00", "14:30"],
    [3, 5, "08:00", "10:00"],
    [0, 5, "10:30", "12:00"],
    [1, 6, "09:00", "10:30"],
  ];
  const classes = [1, 2, 3, 4].flatMap((w) =>
    rows.map((r) => ({
      id: uid(),
      week: w,
      subjectId: subjects[r[0]].id,
      instructor: subjects[r[0]].instructor,
      room: subjects[r[0]].room,
      day: r[1],
      start: r[2],
      end: r[3],
    })),
  );
  const tasks = [
    ["Problem Set 5", 0, 2, "High"],
    ["Lab Report: Motion", 1, 4, "Medium"],
    ["Essay Draft", 2, -1, "High"],
    ["Chapter 3 Reading", 4, 7, "Low"],
    ["Project Prototype", 3, 10, "Medium"],
    ["Quiz Review", 0, -3, "Low", true],
  ].map((a) => ({
    id: uid(),
    title: a[0],
    subjectId: subjects[a[1]].id,
    deadline: t(a[2]),
    priority: a[3],
    done: !!a[4],
  }));
  return {
    user: "Student",
    subjects,
    classes,
    tasks,
    week: 1,
    anchor: { week: 1, monday: iso(mondayOf(new Date())) },
  };
}
/* Upgrades data saved by the older version: classes without a week are kept in Week 1 and copied to Weeks 2-4 (they used to repeat every week). Nothing is deleted. */
function migrate(d) {
  d.classes = d.classes || [];
  d.tasks = d.tasks || [];
  if (!d.anchor) d.anchor = { week: 1, monday: iso(mondayOf(new Date())) };
  if (![1, 2, 3, 4].includes(d.week)) d.week = 1;
  const old = d.classes.filter((c) => !c.week);
  if (old.length) {
    old.forEach((c) => (c.week = 1));
    [2, 3, 4].forEach((w) =>
      old.forEach((c) => d.classes.push({ ...c, id: uid(), week: w })),
    );
  }
  return d;
}
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && d.subjects) return migrate(d);
  } catch (e) {}
  return seed();
}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {
    toast("Could not save to this browser", "error");
  }
};
let S = load();
save();
const sub = (id) => S.subjects.find((s) => s.id === id);
const col = (s) => COLORS[(s ? s.ci : 0) % COLORS.length];

/* ---------- UI state ---------- */
let view = "dashboard";
let selDay = new Date().getDay() || 1;
let calMonth = new Date();
calMonth.setDate(1);
let selDate = iso(new Date());
const F = { q: "", wk: "", day: "", sub: "", sq: "", ts: "all" };

/* ---------- Helpers: toast, modal, confirm ---------- */
function toast(msg, type = "ok") {
  const el = document.createElement("div");
  el.className = "toast " + (type === "error" ? "error" : "");
  el.textContent = msg;
  $("#toasts").append(el);
  setTimeout(() => el.remove(), 3000);
}
const field = (label, input, name) =>
  `<label>${label}${input}<small class="err" data-err="${name}"></small></label>`;
function openModal(title, body, onSave) {
  $("#mTitle").textContent = title;
  $("#mBody").innerHTML = body;
  $("#mSave").hidden = !onSave;
  $("#mForm").onsubmit = (e) => {
    e.preventDefault();
    if (!onSave) return;
    $$("[data-err]").forEach((x) => (x.textContent = ""));
    const errs = onSave(Object.fromEntries(new FormData(e.target)));
    if (errs) {
      for (const k in errs) {
        const x = $(`[data-err="${k}"]`);
        if (x) x.textContent = errs[k];
      }
      toast("Please fix the errors in the form", "error");
      return;
    }
    closeAll();
  };
  $("#modal").classList.add("open");
  const first = $("#mBody input,#mBody select");
  if (first) first.focus();
}
function ask(msg, cb) {
  $("#cMsg").textContent = msg;
  $("#cYes").onclick = () => {
    closeAll();
    cb();
  };
  $("#confirm").classList.add("open");
}
const closeAll = () =>
  $$(".overlay").forEach((o) => o.classList.remove("open"));

/* ---------- Forms ---------- */
const subjOpts = (sel) =>
  S.subjects
    .map(
      (s) =>
        `<option value="${s.id}" ${s.id === sel ? "selected" : ""}>${esc(s.name)} (${esc(s.code)})</option>`,
    )
    .join("");
const text = (n, v = "", ph = "") =>
  `<input name="${n}" value="${esc(v)}" placeholder="${ph}">`;

function classForm(id) {
  if (!S.subjects.length) {
    toast("Add a subject before scheduling a class", "error");
    return;
  }
  const c = S.classes.find((x) => x.id === id);
  const s0 = S.subjects[0];
  const v = c || {
    subjectId: s0.id,
    instructor: s0.instructor,
    room: s0.room,
    week: S.week,
    day: 1,
    start: "08:00",
    end: "09:30",
  };
  const dayOpts = [1, 2, 3, 4, 5, 6]
    .map(
      (d) =>
        `<option value="${d}" ${d === v.day ? "selected" : ""}>${DAYS[d]}</option>`,
    )
    .join("");
  openModal(
    c ? "Edit class" : "Add class",
    field(
      "Subject",
      `<select name="subjectId">${subjOpts(v.subjectId)}</select>`,
      "subjectId",
    ) +
      field("Instructor", text("instructor", v.instructor), "instructor") +
      field("Classroom", text("room", v.room), "room") +
      field(
        "Week",
        `<select name="week">${[1, 2, 3, 4].map((w) => `<option value="${w}" ${w === v.week ? "selected" : ""}>Week ${w}</option>`).join("")}</select>`,
        "week",
      ) +
      field("Day", `<select name="day">${dayOpts}</select>`, "day") +
      `<div class="row2">${field("Start time", `<input type="time" name="start" value="${v.start}">`, "start")}${field("End time", `<input type="time" name="end" value="${v.end}">`, "end")}</div>`,
    (d) => {
      const er = {};
      if (!d.instructor.trim()) er.instructor = "Enter the instructor name.";
      if (!d.room.trim()) er.room = "Enter the classroom.";
      if (!d.start) er.start = "Choose a start time.";
      if (!d.end) er.end = "Choose an end time.";
      if (d.start && d.end && mins(d.end) <= mins(d.start))
        er.end = "End time must be after the start time.";
      if (!Object.keys(er).length) {
        const clash = S.classes.find(
          (x) =>
            x.id !== id &&
            x.week === +d.week &&
            x.day === +d.day &&
            mins(d.start) < mins(x.end) &&
            mins(x.start) < mins(d.end),
        );
        if (clash)
          er.start = `Overlaps with ${sub(clash.subjectId)?.name || "another class"} in Week ${d.week} (${f12(clash.start)}–${f12(clash.end)}).`;
      }
      if (Object.keys(er).length) return er;
      const rec = {
        id: id || uid(),
        subjectId: d.subjectId,
        instructor: d.instructor.trim(),
        room: d.room.trim(),
        week: +d.week,
        day: +d.day,
        start: d.start,
        end: d.end,
      };
      if (c) Object.assign(c, rec);
      else S.classes.push(rec);
      S.week = rec.week; // show the week the class was saved in
      save();
      render();
      toast(c ? "Class updated" : "Class added");
    },
  );
  // Pre-fill instructor/room when a different subject is picked (add mode)
  $("[name=subjectId]").onchange = (e) => {
    const s = sub(e.target.value);
    if (s) {
      $("[name=instructor]").value = s.instructor;
      $("[name=room]").value = s.room;
    }
  };
}

function subjectForm(id) {
  const s = sub(id),
    v = s || { name: "", code: "", instructor: "", units: 3, room: "" };
  openModal(
    s ? "Edit subject" : "Add subject",
    field("Subject name", text("name", v.name, "e.g. Biology"), "name") +
      field("Subject code", text("code", v.code, "e.g. BIO101"), "code") +
      field("Instructor", text("instructor", v.instructor), "instructor") +
      `<div class="row2">${field("Units", `<input type="number" name="units" min="1" max="12" value="${v.units}">`, "units")}${field("Classroom", text("room", v.room), "room")}</div>`,
    (d) => {
      const er = {};
      if (!d.name.trim()) er.name = "Enter the subject name.";
      if (!d.code.trim()) er.code = "Enter the subject code.";
      else if (
        S.subjects.some(
          (x) =>
            x.id !== id && x.code.toLowerCase() === d.code.trim().toLowerCase(),
        )
      )
        er.code = "This code is already used.";
      if (!d.instructor.trim()) er.instructor = "Enter the instructor name.";
      if (!(+d.units >= 1 && +d.units <= 12))
        er.units = "Units must be between 1 and 12.";
      if (!d.room.trim()) er.room = "Enter the classroom.";
      if (Object.keys(er).length) return er;
      const rec = {
        name: d.name.trim(),
        code: d.code.trim().toUpperCase(),
        instructor: d.instructor.trim(),
        units: +d.units,
        room: d.room.trim(),
      };
      if (s) Object.assign(s, rec);
      else S.subjects.push({ id: uid(), ci: S.subjects.length, ...rec });
      save();
      render();
      toast(s ? "Subject updated" : "Subject added");
    },
  );
}

function taskForm(id) {
  if (!S.subjects.length) {
    toast("Add a subject before creating assignments", "error");
    return;
  }
  const t = S.tasks.find((x) => x.id === id),
    v = t || {
      title: "",
      subjectId: S.subjects[0].id,
      deadline: iso(addDays(new Date(), 3)),
      priority: "Medium",
      done: false,
    };
  const opt = (a, sel) =>
    a
      .map((x) => `<option ${x === sel ? "selected" : ""}>${x}</option>`)
      .join("");
  openModal(
    t ? "Edit assignment" : "Add assignment",
    field("Title", text("title", v.title, "e.g. Chapter 4 problems"), "title") +
      field(
        "Subject",
        `<select name="subjectId">${subjOpts(v.subjectId)}</select>`,
        "subjectId",
      ) +
      `<div class="row2">${field("Deadline", `<input type="date" name="deadline" value="${v.deadline}">`, "deadline")}${field("Priority", `<select name="priority">${opt(["Low", "Medium", "High"], v.priority)}</select>`, "priority")}</div>` +
      field(
        "Status",
        `<select name="status">${opt(["Pending", "Completed"], v.done ? "Completed" : "Pending")}</select>`,
        "status",
      ),
    (d) => {
      const er = {};
      if (!d.title.trim()) er.title = "Enter a title.";
      if (!d.deadline) er.deadline = "Choose a deadline.";
      if (Object.keys(er).length) return er;
      const rec = {
        title: d.title.trim(),
        subjectId: d.subjectId,
        deadline: d.deadline,
        priority: d.priority,
        done: d.status === "Completed",
      };
      if (t) Object.assign(t, rec);
      else S.tasks.push({ id: uid(), ...rec });
      save();
      render();
      toast(t ? "Assignment updated" : "Assignment added");
    },
  );
}

/* ---------- View building blocks ---------- */
const head = (title, sub, btn) =>
  `<div class="head"><div><h2>${title}</h2><p>${sub}</p></div>${btn || ""}</div>`;
const addBtn = (act, label) =>
  `<button class="btn" data-act="${act}">${ico("plus")}${label}</button>`;
const empty = (t, p) => `<div class="empty"><b>${t}</b>${p}</div>`;
const sorted = (a) =>
  [...a].sort((x, y) => x.day - y.day || mins(x.start) - mins(y.start));
const isLive = (c) =>
  c.week === curWeek() &&
  c.day === new Date().getDay() &&
  mins(c.start) <= nowMin() &&
  nowMin() < mins(c.end);

function classCard(c, live = true, click = true) {
  const s = sub(c.subjectId) || { name: "Unknown subject", code: "", ci: 0 },
    [bg, fg] = col(s);
  const tag = click
    ? `button data-act="edit-class" data-id="${c.id}" title="Edit this class"`
    : "div";
  return `<${tag} class="cls" style="--bg:${bg};--fg:${fg}"><b>${esc(s.name)}</b><small>${esc(s.code)} · ${esc(c.instructor)}</small><small>${esc(c.room)}</small>
    <small class="time">${f12(c.start)} – ${f12(c.end)} ${live && isLive(c) ? '<span class="live">ONGOING</span>' : ""}</small></${click ? "button" : "div"}>`;
}

function taskStatus(t) {
  if (t.done) return '<span class="chip green">Completed</span>';
  const n = daysFrom(t.deadline);
  if (n < 0)
    return `<span class="chip red">Overdue by ${-n} day${n === -1 ? "" : "s"}</span>`;
  if (n === 0) return '<span class="chip red">Due today</span>';
  if (n === 1) return '<span class="chip">Due tomorrow</span>';
  return `<span class="chip grey">Due in ${n} days</span>`;
}
function taskRow(t, actions = true) {
  const s = sub(t.subjectId);
  return `<div class="task ${t.done ? "done" : ""}">
    <button class="check" data-act="toggle-task" data-id="${t.id}" aria-label="Toggle completed">${t.done ? ico("check") : ""}</button>
    <div class="body"><b>${esc(t.title)}</b><small>${esc(s ? s.name : "No subject")} · ${shortDate(parse(t.deadline))}</small></div>
    ${taskStatus(t)} <span class="chip ${t.priority}">${t.priority}</span>
    ${actions ? `<div class="acts"><button class="sm" data-act="edit-task" data-id="${t.id}" aria-label="Edit">${ico("edit")}</button><button class="sm del" data-act="del-task" data-id="${t.id}" aria-label="Delete">${ico("trash")}</button></div>` : ""}</div>`;
}
const pendingTasks = () =>
  S.tasks
    .filter((t) => !t.done)
    .sort((a, b) => a.deadline.localeCompare(b.deadline));

/* ---------- Views ---------- */
function vDashboard() {
  const today = new Date().getDay(),
    todays = sorted(
      S.classes.filter((c) => c.week === curWeek() && c.day === today),
    );
  let upcoming = 0;
  for (let i = 0; i < 7; i++) {
    const d = addDays(new Date(), i);
    upcoming += S.classes.filter(
      (c) =>
        c.week === weekOf(d) &&
        c.day === d.getDay() &&
        (i > 0 || mins(c.start) > nowMin()),
    ).length;
  }
  const stat = (ic, n, l) =>
    `<div class="card stat"><div class="ic">${ico(ic)}</div><div><b>${n}</b><span>${l}</span></div></div>`;
  return (
    head("Dashboard", `Your day at a glance · this is Week ${curWeek()}`) +
    `<div class="grid stats">${stat("book", S.subjects.length, "Total subjects")}${stat("clock", todays.length, "Classes today")}${stat("cal", upcoming, "Upcoming classes (next 7 days)")}${stat("check", pendingTasks().length, "Pending assignments")}</div>
    <div class="grid two"><div class="card"><h3>Today's classes</h3>${todays.length ? todays.map((c) => classCard(c)).join("") : empty("No classes today", "Enjoy the free time or add a class.")}</div>
    <div class="card"><h3>Upcoming deadlines</h3>${
      pendingTasks()
        .slice(0, 5)
        .map((t) => taskRow(t, false))
        .join("") || empty("All caught up", "No pending assignments.")
    }</div></div>`
  );
}

function schedList() {
  const q = F.q.toLowerCase();
  const rows = [...S.classes]
    .sort(
      (a, b) =>
        a.week - b.week || a.day - b.day || mins(a.start) - mins(b.start),
    )
    .filter((c) => {
      const s = sub(c.subjectId) || {};
      return (
        (!F.wk || c.week === +F.wk) &&
        (!F.day || c.day === +F.day) &&
        (!F.sub || c.subjectId === F.sub) &&
        (!q ||
          [s.name, s.code, c.instructor, c.room].some((x) =>
            String(x || "")
              .toLowerCase()
              .includes(q),
          ))
      );
    });
  if (!rows.length)
    return empty(
      "No classes found",
      S.classes.length
        ? "Try a different search or filter."
        : "Add your first class to build your timetable.",
    );
  return (
    `<div class="card table-wrap"><table><thead><tr><th>Subject</th><th>Week</th><th>Day</th><th>Time</th><th>Instructor</th><th>Classroom</th><th></th></tr></thead><tbody>` +
    rows
      .map((c) => {
        const s = sub(c.subjectId) || { name: "?", code: "" };
        return `<tr><td><b>${esc(s.name)}</b><br><small style="color:var(--muted)">${esc(s.code)}</small></td><td>Week ${c.week}</td><td>${DAYS[c.day]}</td><td>${f12(c.start)} – ${f12(c.end)} ${isLive(c) ? '<span class="live">ONGOING</span>' : ""}</td><td>${esc(c.instructor)}</td><td>${esc(c.room)}</td>
      <td><div class="acts"><button class="sm" data-act="edit-class" data-id="${c.id}" aria-label="Edit">${ico("edit")}</button><button class="sm del" data-act="del-class" data-id="${c.id}" aria-label="Delete">${ico("trash")}</button></div></td></tr>`;
      })
      .join("") +
    "</tbody></table></div>"
  );
}
function vSchedule() {
  return (
    head(
      "My Schedule",
      "All your classes in one place.",
      addBtn("add-class", "Add class"),
    ) +
    `<div class="toolbar"><input data-f="q" value="${esc(F.q)}" placeholder="Search subject, code, instructor or classroom" aria-label="Search schedule">
    <select data-f="wk" aria-label="Filter by week"><option value="">All weeks</option>${[1, 2, 3, 4].map((w) => `<option value="${w}" ${+F.wk === w ? "selected" : ""}>Week ${w}</option>`).join("")}</select>
    <select data-f="day" aria-label="Filter by day"><option value="">All days</option>${[1, 2, 3, 4, 5, 6].map((d) => `<option value="${d}" ${+F.day === d ? "selected" : ""}>${DAYS[d]}</option>`).join("")}</select>
    <select data-f="sub" aria-label="Filter by subject"><option value="">All subjects</option>${S.subjects.map((s) => `<option value="${s.id}" ${F.sub === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select></div>
    <div id="schList">${schedList()}</div>`
  );
}

function vTimetable() {
  const t = new Date(),
    cw = curWeek(),
    w = S.week;
  const days = [1, 2, 3, 4, 5, 6].map((d) => ({
    d,
    today: d === t.getDay() && w === cw,
    n: S.classes.filter((c) => c.week === w && c.day === d).length,
  }));
  return (
    head(
      "Weekly Timetable",
      `Showing Week ${w}${w === cw ? " (current week)" : ""}`,
      `<div class="weeknav">${w !== cw ? `<button class="btn ghost" data-act="set-week">Set Week ${w} as current</button>` : ""}${addBtn("add-class", "Add class")}</div>`,
    ) +
    `<div class="weeks" role="tablist">${[1, 2, 3, 4].map((n) => `<button class="wk ${n === w ? "on" : ""}" data-act="week" data-id="${n}" role="tab" aria-selected="${n === w}">Week ${n}${n === cw ? "<small>Current</small>" : ""}</button>`).join("")}</div>
    <div class="tabs">${days.map((o) => `<button class="tab ${o.d === selDay ? "on" : ""} ${o.today ? "today" : ""}" data-act="day" data-id="${o.d}" title="${o.n} class(es)"><small>${DAYS[o.d].slice(0, 3)}</small><b>${o.n}</b></button>`).join("")}</div>
    <div class="week">${days
      .map((o) => {
        const list = sorted(
          S.classes.filter((c) => c.week === w && c.day === o.d),
        );
        return `<div class="col ${o.d === selDay ? "sel" : ""} ${o.today ? "today" : ""}"><h4>${DAYS[o.d]}<small>${o.n} class${o.n === 1 ? "" : "es"}</small></h4>${list.map((c) => classCard(c)).join("") || '<p class="none">No classes</p>'}</div>`;
      })
      .join("")}</div>`
  );
}

function subList() {
  const q = F.sq.toLowerCase(),
    list = S.subjects.filter(
      (s) =>
        !q ||
        [s.name, s.code, s.instructor, s.room].some((x) =>
          x.toLowerCase().includes(q),
        ),
    );
  if (!list.length)
    return empty(
      "No subjects found",
      S.subjects.length
        ? "Try a different search."
        : "Add your first subject to get started.",
    );
  return `<div class="grid cards">${list
    .map((s) => {
      const [bg, fg] = col(s);
      return `<div class="card subj" style="--fg:${fg}"><h3>${esc(s.name)}</h3><p>${esc(s.code)} · ${s.units} unit${s.units > 1 ? "s" : ""}</p><p style="margin-top:8px">${esc(s.instructor)}<br>${esc(s.room)}</p>
    <div class="row"><span class="chip" style="background:${bg};color:${fg}">${S.classes.filter((c) => c.subjectId === s.id).length} class(es)</span>
    <div class="acts"><button class="sm" data-act="edit-subject" data-id="${s.id}" aria-label="Edit">${ico("edit")}</button><button class="sm del" data-act="del-subject" data-id="${s.id}" aria-label="Delete">${ico("trash")}</button></div></div></div>`;
    })
    .join("")}</div>`;
}
const vSubjects = () =>
  head(
    "Subjects",
    "Manage the courses you are taking.",
    addBtn("add-subject", "Add subject"),
  ) +
  `<div class="toolbar"><input data-f="sq" value="${esc(F.sq)}" placeholder="Search by name, code, instructor or classroom" aria-label="Search subjects"></div><div id="subList">${subList()}</div>`;

function taskList() {
  const list = [...S.tasks]
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .filter(
      (t) =>
        F.ts === "all" ||
        (F.ts === "done"
          ? t.done
          : F.ts === "overdue"
            ? !t.done && daysFrom(t.deadline) < 0
            : !t.done),
    );
  return (
    list.map((t) => taskRow(t)).join("") ||
    empty("Nothing here", "No assignments match this filter.")
  );
}
function vTasks() {
  const od = S.tasks.filter((t) => !t.done && daysFrom(t.deadline) < 0).length,
    soon = S.tasks.filter(
      (t) => !t.done && daysFrom(t.deadline) >= 0 && daysFrom(t.deadline) <= 3,
    ).length;
  return (
    head(
      "Tasks & Assignments",
      `${od} overdue · ${soon} due in the next 3 days`,
      addBtn("add-task", "Add assignment"),
    ) +
    `<div class="toolbar"><select data-f="ts" aria-label="Filter assignments">${[
      ["all", "All assignments"],
      ["pending", "Pending"],
      ["overdue", "Overdue"],
      ["done", "Completed"],
    ]
      .map(
        (o) =>
          `<option value="${o[0]}" ${F.ts === o[0] ? "selected" : ""}>${o[1]}</option>`,
      )
      .join("")}</select></div><div id="taskList">${taskList()}</div>`
  );
}

const eventsOn = (ds) => ({
  classes: sorted(
    S.classes.filter(
      (c) => c.week === weekOf(parse(ds)) && c.day === parse(ds).getDay(),
    ),
  ),
  tasks: S.tasks.filter((t) => t.deadline === ds),
});
function vCalendar() {
  const y = calMonth.getFullYear(),
    m = calMonth.getMonth(),
    start = addDays(new Date(y, m, 1), -new Date(y, m, 1).getDay());
  let cells = "";
  for (let i = 0; i < 42; i++) {
    const d = addDays(start, i),
      ds = iso(d),
      e = eventsOn(ds);
    cells += `<button class="day ${d.getMonth() !== m ? "out" : ""} ${ds === iso(new Date()) ? "today" : ""} ${ds === selDate ? "sel" : ""}" data-act="cal-day" data-id="${ds}" aria-label="${ds}"><b>${d.getDate()}</b>
      <span class="dots">${e.classes
        .slice(0, 3)
        .map(() => "<s></s>")
        .join(
          "",
        )}${e.tasks.map(() => '<s class="t"></s>').join("")}</span></button>`;
  }
  const e = eventsOn(selDate),
    sd = parse(selDate);
  return (
    head(
      "Calendar",
      'Classes <span class="chip">●</span> and assignment deadlines <span class="chip red">●</span>',
      `<div class="weeknav"><button class="sm" data-act="prev-month" aria-label="Previous month">${ico("l")}</button><b>${MONTHS[m]} ${y}</b><button class="sm" data-act="next-month" aria-label="Next month">${ico("r")}</button><button class="btn ghost" data-act="this-month">Today</button></div>`,
    ) +
    `<div class="grid two" style="grid-template-columns:2fr 1fr"><div class="card"><div class="cal">${DAYS.map((d) => `<div class="dow">${d.slice(0, 3)}</div>`).join("")}${cells}</div></div>
    <div class="card"><h3>${DAYS[sd.getDay()]}, ${shortDate(sd)}</h3>${
      e.classes
        .map((c) => {
          const s = sub(c.subjectId) || {};
          return `<div class="ev"><i></i><div><b>${esc(s.name)}</b><br><small>${f12(c.start)} – ${f12(c.end)} · ${esc(c.room)}</small></div></div>`;
        })
        .join("") +
        e.tasks
          .map(
            (t) =>
              `<div class="ev"><i class="t"></i><div><b>${esc(t.title)}</b><br><small>Deadline · ${t.done ? "Completed" : "Pending"} · ${t.priority} priority</small></div></div>`,
          )
          .join("") ||
      empty("Nothing scheduled", "No classes or deadlines on this day.")
    }</div></div>`
  );
}

function vSettings() {
  return (
    head("Settings", "Personalize the app and manage your data.") +
    `<div class="card" style="max-width:520px;margin-bottom:18px"><h3>Profile</h3><form id="nameForm" class="toolbar"><input name="name" value="${esc(S.user)}" aria-label="Student name" maxlength="30"><button class="btn">Save name</button></form></div>
    <div class="card" style="max-width:520px"><h3>Data</h3><p style="color:var(--muted);margin-bottom:14px">Everything is stored in this browser only.</p>
    <div class="toolbar"><button class="btn ghost" data-act="reset">Restore sample data</button><button class="btn danger" data-act="clear">Delete all data</button></div></div>`
  );
}

/* ---------- Rendering ---------- */
const VIEWS = {
  dashboard: vDashboard,
  schedule: vSchedule,
  timetable: vTimetable,
  subjects: vSubjects,
  tasks: vTasks,
  calendar: vCalendar,
  settings: vSettings,
};
function icons() {
  $$("i[data-i]").forEach((i) => {
    if (!i.firstChild)
      i.innerHTML = `<svg viewBox="0 0 24 24"><path d="${P[i.dataset.i]}"/></svg>`;
  });
}
function render() {
  const h = new Date().getHours();
  $("#greet").textContent =
    `Good ${h < 12 ? "Morning" : h < 18 ? "Afternoon" : "Evening"}, ${S.user}!`;
  $("#today").textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  $("#uname").textContent = S.user;
  $("#avatar").textContent = S.user.trim().charAt(0).toUpperCase() || "S";
  $("#dot").hidden = !notes().length;
  $$(".nav[data-view]").forEach((b) =>
    b.classList.toggle("active", b.dataset.view === view),
  );
  $$(".view").forEach((v) => v.classList.toggle("show", v.id === "v-" + view));
  $("#v-" + view).innerHTML = VIEWS[view]();
  icons();
}
function refreshLists() {
  if ($("#schList")) $("#schList").innerHTML = schedList();
  if ($("#subList")) $("#subList").innerHTML = subList();
  if ($("#taskList")) $("#taskList").innerHTML = taskList();
  icons();
}
function notes() {
  const n = [],
    td = new Date().getDay();
  S.tasks
    .filter((t) => !t.done && daysFrom(t.deadline) < 0)
    .forEach((t) => n.push(`Overdue: ${t.title}`));
  S.tasks
    .filter(
      (t) => !t.done && daysFrom(t.deadline) >= 0 && daysFrom(t.deadline) <= 2,
    )
    .forEach((t) =>
      n.push(
        `Due ${daysFrom(t.deadline) === 0 ? "today" : "in " + daysFrom(t.deadline) + " day(s)"}: ${t.title}`,
      ),
    );
  const next = sorted(
    S.classes.filter(
      (c) => c.week === curWeek() && c.day === td && mins(c.start) > nowMin(),
    ),
  )[0];
  if (next)
    n.unshift(
      `Next class: ${(sub(next.subjectId) || {}).name} at ${f12(next.start)}`,
    );
  return n;
}

/* ---------- Events ---------- */
const go = (v) => {
  view = v;
  $("#sidebar").classList.remove("open");
  $(".scrim").classList.remove("open");
  render();
  window.scrollTo(0, 0);
};
const del = (what, msg, fn) =>
  ask(msg, () => {
    fn();
    save();
    render();
    toast(what + " deleted");
  });
const ACTIONS = {
  nav: (_, el) => go(el.dataset.view),
  menu: () => {
    $("#sidebar").classList.toggle("open");
    $(".scrim").classList.toggle("open");
  },
  close: closeAll,
  logout: () =>
    ask("You will be signed out. Your data stays saved on this device.", () => {
      $("#app").hidden = true;
      $("#bye").hidden = false;
    }),
  login: () => {
    $("#bye").hidden = true;
    $("#app").hidden = false;
    go("dashboard");
  },
  notif: () => {
    const n = notes();
    openModal(
      "Notifications",
      n.length
        ? `<ul class="notes">${n.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`
        : empty("You are all caught up", "No new notifications."),
      null,
    );
  },
  "add-class": () => classForm(),
  "edit-class": (id) => classForm(id),
  "del-class": (id) =>
    del(
      "Class",
      "This class will be removed from your schedule.",
      () => (S.classes = S.classes.filter((c) => c.id !== id)),
    ),
  "add-subject": () => subjectForm(),
  "edit-subject": (id) => subjectForm(id),
  "del-subject": (id) =>
    del(
      "Subject",
      "This also removes its classes. Its assignments will stay but lose their subject.",
      () => {
        S.subjects = S.subjects.filter((s) => s.id !== id);
        S.classes = S.classes.filter((c) => c.subjectId !== id);
      },
    ),
  "add-task": () => taskForm(),
  "edit-task": (id) => taskForm(id),
  "del-task": (id) =>
    del(
      "Assignment",
      "This assignment will be permanently removed.",
      () => (S.tasks = S.tasks.filter((t) => t.id !== id)),
    ),
  "toggle-task": (id) => {
    const t = S.tasks.find((x) => x.id === id);
    t.done = !t.done;
    save();
    render();
    toast(t.done ? "Marked as completed" : "Marked as pending");
  },
  week: (id) => {
    S.week = +id;
    save();
    render();
  },
  "set-week": () => {
    S.anchor = { week: S.week, monday: iso(mondayOf(new Date())) };
    save();
    render();
    toast(`Week ${S.week} is now the current week`);
  },
  theme: () => toggleTheme(),
  day: (id) => {
    selDay = +id;
    render();
  },
  "prev-month": () => {
    calMonth.setMonth(calMonth.getMonth() - 1);
    render();
  },
  "next-month": () => {
    calMonth.setMonth(calMonth.getMonth() + 1);
    render();
  },
  "this-month": () => {
    calMonth = new Date();
    calMonth.setDate(1);
    selDate = iso(new Date());
    render();
  },
  "cal-day": (id) => {
    selDate = id;
    render();
  },
  reset: () =>
    ask("Replace everything with the sample schedule?", () => {
      S = seed();
      save();
      render();
      toast("Sample data restored");
    }),
  clear: () =>
    ask("This deletes all subjects, classes and assignments.", () => {
      S.subjects = [];
      S.classes = [];
      S.tasks = [];
      save();
      render();
      toast("All data deleted");
    }),
};
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (el) {
    ACTIONS[el.dataset.act]?.(el.dataset.id, el);
    return;
  }
  if (e.target.classList.contains("overlay")) closeAll();
});
document.addEventListener("input", (e) => {
  const k = e.target.dataset.f;
  if (k) {
    F[k] = e.target.value;
    refreshLists();
  }
});
document.addEventListener("change", (e) => {
  const k = e.target.dataset.f;
  if (k) {
    F[k] = e.target.value;
    refreshLists();
  }
});
document.addEventListener("submit", (e) => {
  if (e.target.id !== "nameForm") return;
  e.preventDefault();
  const n = new FormData(e.target).get("name").trim();
  if (!n) return toast("Enter a name", "error");
  S.user = n;
  save();
  render();
  toast("Name saved");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAll();
});

/* ---------- Theme (light / dark) ---------- */
const THEME_KEY = "studyplan-theme";
function setTheme(t, animate) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-anim");
    setTimeout(() => root.classList.remove("theme-anim"), 400);
  }
  root.dataset.theme = t;
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch (e) {}
  const m = $("meta[name=theme-color]");
  if (m) m.content = t === "dark" ? "#121212" : "#f28c28";
  const btn = $("#themeBtn");
  btn.title = t === "dark" ? "Switch to light mode" : "Switch to dark mode";
  const i = $("i", btn);
  i.dataset.i = t === "dark" ? "moon" : "sun";
  i.innerHTML = "";
  icons();
}
const toggleTheme = () =>
  setTheme(
    document.documentElement.dataset.theme === "dark" ? "light" : "dark",
    true,
  );
let savedTheme = "light";
try {
  savedTheme = localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
} catch (e) {}
setTheme(savedTheme);

render();
setInterval(() => {
  if (
    !document.querySelector(".overlay.open") &&
    !document.activeElement.matches("input,select")
  )
    render();
}, 60000); // keeps the "ongoing" badge fresh

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch((error) => {
    console.error("Service worker registration failed:", error);
  });
} else {
  console.warn("Offline support requires a secure context (HTTPS or localhost).");
}
