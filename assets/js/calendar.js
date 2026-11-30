/* 年度賽事年曆 — 由 data/competitions.js 生成 */
(function () {
  const DATA = window.BADMINTON_LOG;
  if (!DATA) return;
  const YEAR = 2026;
  const comps = (DATA.competitions || []).filter((c) => c.start && c.start.slice(0, 4) === String(YEAR));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const key = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;

  function expand(c) {
    const out = [];
    const s = new Date(c.start + "T00:00:00");
    const e = new Date((c.end || c.start) + "T00:00:00");
    for (let d = new Date(s); d <= e; d.setDate(d.getDate() + 1)) {
      out.push({ date: key(d.getFullYear(), d.getMonth() + 1, d.getDate()), isStart: d.getTime() === s.getTime(), isEnd: d.getTime() === e.getTime() });
    }
    return out;
  }

  const dayMap = {};   // 比賽日
  const travelMap = {}; // 行程日（外遊期間，唔一定比賽）
  comps.forEach((c) => {
    expand(c).forEach((x) => {
      (dayMap[x.date] = dayMap[x.date] || []).push({ comp: c, isStart: x.isStart, isEnd: x.isEnd });
    });
    if (c.travel_start && c.travel_end) {
      expand({ start: c.travel_start, end: c.travel_end }).forEach((x) => {
        (travelMap[x.date] = travelMap[x.date] || []).push({ comp: c, isStart: x.isStart, isEnd: x.isEnd });
      });
    }
  });

  /* KPI */
  const kpis = document.getElementById("calKpis");
  if (kpis) {
    const cities = [...new Set(comps.map((c) => c.city).filter((v) => v && v !== "待補"))];
    const totalMatches = comps.reduce((n, c) => n + (c.schedule || []).filter((m) => (m.owner || "me") === "me").length, 0);
    kpis.innerHTML = [
      ["賽事", comps.length],
      ["賽期日數", Object.keys(dayMap).length],
      ["場次", totalMatches || "—"],
      ["城市", cities.length || "—"]
    ].map(([k, v]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join("");
  }

  /* 年度條 */
  const rail = document.getElementById("yearRail");
  if (rail) {
    let html = "";
    for (let m = 1; m <= 12; m++) {
      const list = comps.filter((c) => +c.start.slice(5, 7) === m);
      const bars = list.map((c) => `<i class="${c.type === "team" ? "team" : ""}"></i>`).join("");
      html += `<button data-m="${m}"><span class="m">${m} 月</span><span class="bar">${bars}</span><span class="n">${list.length || "—"}</span></button>`;
    }
    rail.innerHTML = html;
    rail.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        const el = document.getElementById("m-" + b.dataset.m);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  /* 月卡 */
  const DOW = ["日", "一", "二", "三", "四", "五", "六"];
  const grid = document.getElementById("monthGrid");
  if (!grid) return;
  const todayKey = key(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate());
  let html = "";
  const emptyMonths = [];
  for (let m = 1; m <= 12; m++) {
    const first = new Date(YEAR, m - 1, 1);
    const lastDay = new Date(YEAR, m, 0).getDate();
    const startDow = first.getDay();
    const list = comps.filter((c) => +c.start.slice(5, 7) === m);
    let cells = "";
    // 空白格
    for (let i = 0; i < startDow; i++) cells += '<div class="cell empty"></div>';
    for (let d = 1; d <= lastDay; d++) {
      const k = key(YEAR, m, d);
      const marks = dayMap[k];
      const trip = travelMap[k];
      if (!marks && !trip) {
        cells += `<div class="cell"><span class="d">${d}</span></div>`;
        continue;
      }
      if (!marks && trip) {
        const tc = trip[0].comp;
        const tcls = ["cell", "travel", tc.type === "team" ? "team-t" : "ind-t"];
        if (trip[0].isStart) tcls.push("t-start");
        if (trip.some((x) => x.isEnd)) tcls.push("t-end");
        const thref = tc.detail ? `../${tc.detail}` : "";
        const ttip = `${tc.title}｜行程（非比賽日）`;
        cells += `<div class="${tcls.join(" ")}" data-tip="${esc(ttip)}"><span class="d">${d}</span>${trip[0].isStart ? '<span class="lbl">行程</span>' : ""}${thref ? `<a href="${esc(thref)}" aria-label="${esc(ttip)}"></a>` : ""}</div>`;
        continue;
      }
      const c = marks[0].comp;
      const cls = ["cell", c.type === "team" ? "team" : "ind"];
      if (trip) cls.push("in-trip");
      if (marks[0].isStart) cls.push("edge-start");
      if (marks.some((x) => x.isEnd)) cls.push("edge-end");
      if (k === todayKey) cls.push("today");
      const label = marks[0].isStart ? `<span class="lbl">${esc(c.short || c.title)}</span>` : '<span class="dotmark"></span>';
      const href = c.detail ? `../${c.detail}` : "";
      const tip = `${c.title}｜${c.events.join("・")}｜${c.type === "team" ? "團體" : "個人"}`;
      cells += `<div class="${cls.join(" ")}" data-tip="${esc(tip)}"><span class="d">${d}</span>${label}${href ? `<a href="${esc(href)}" aria-label="${esc(tip)}"></a>` : ""}</div>`;
    }
    const rows = Math.ceil((startDow + lastDay) / 7);
    const pad2 = rows * 7 - startDow - lastDay;
    for (let i = 0; i < pad2; i++) cells += '<div class="cell empty"></div>';

    if (!list.length) { emptyMonths.push(m); continue; }
    html += `<div class="month" id="m-${m}">
      <div class="month-head"><b>${m} 月</b><small>${list.length ? `<span class="cnt">${list.length} 場</span>` : "未有賽事"}</small></div>
      <div class="dows">${DOW.map((d, i) => `<span class="${i === 0 || i === 6 ? "we" : ""}">${d}</span>`).join("")}</div>
      <div class="days">${cells}</div>
    </div>`;
  }
  if (emptyMonths.length) {
    html += `<div class="no-month">${emptyMonths.join("、")} 月：未有賽事</div>`;
  }
  grid.innerHTML = html;

  /* 點格仔提示 */
  grid.querySelectorAll(".cell[data-tip]").forEach((el) => {
    el.title = el.dataset.tip;
  });
})();
