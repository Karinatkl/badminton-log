/* 賽果待填清單 — 由 data/competitions.js 自動整理 */
(function () {
  const DATA = window.BADMINTON_LOG;
  if (!DATA) return;
  const comps = (DATA.competitions || []).slice();
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const me = (c) => (c.schedule || []).filter((m) => (m.owner || "me") === "me");
  const isOpen = (m) => !m.result || m.result === "TBD";
  const notPlayed = (m) => m.result === "N/A" || m.result === "BYE";

  const openMatches = [];
  const noSchedule = [];
  const noEval = [];

  comps.forEach((c) => {
    const ms = me(c);
    if (!ms.length) noSchedule.push(c);
    ms.forEach((m) => { if (isOpen(m) && !notPlayed(m)) openMatches.push({ c, m }); });
    const ev = c.evaluation || {};
    const filled = (ev.good && ev.good.length) || (ev.improve && ev.improve.length) || (ev.next && ev.next.length);
    if (!filled) noEval.push(c);
  });

  const kpis = document.getElementById("pKpis");
  if (kpis) {
    kpis.innerHTML = [
      ["待填賽果（場）", openMatches.length || "0"],
      ["未排賽程（賽事）", noSchedule.length || "0"],
      ["未評檢討（賽事）", noEval.length || "0"]
    ].map(([k, v]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join("");
  }

  const body = document.getElementById("openBody");
  if (body) {
    if (!openMatches.length) {
      body.innerHTML = '<tr><td colspan="7" class="dim">所有已排場次都有賽果，犀利。</td></tr>';
    } else {
      body.innerHTML = openMatches.map(({ c, m }) => `          <tr>
            <td class="nowrap">${esc(m.date || c.start)}</td>
            <td><a href="${esc(c.detail)}">${esc(c.short || c.title)}</a><span class="en">${esc(c.title)}</span></td>
            <td class="nowrap">${esc(m.event || (c.events || [])[0] || "—")}</td>
            <td class="nowrap">${esc(m.round || "—")}</td>
            <td class="nowrap dim">${esc(m.no || "—")}</td>
            <td>${esc(m.opponent || "待補")}</td>
            <td><span class="tag tbd">待填</span></td>
          </tr>`).join("");
    }
  }

  const noSchedBox = document.getElementById("noSchedule");
  if (noSchedBox) {
    noSchedBox.innerHTML = noSchedule.length
      ? noSchedule.map((c) => `<li><a href="${esc(c.detail)}">${esc(c.title)}</a><span class="dim">${esc(c.events.join("・") || "—")} · ${esc(c.city || "待補")}</span></li>`).join("")
      : '<li class="dim">全部賽事都有時間表。</li>';
  }

  const noEvalBox = document.getElementById("noEval");
  if (noEvalBox) {
    noEvalBox.innerHTML = noEval.length
      ? noEval.map((c) => `<li><a href="${esc(c.detail)}">${esc(c.title)}</a><span class="dim">${esc(c.events.join("・") || "—")}</span></li>`).join("")
      : '<li class="dim">全部賽事都寫咗檢討。</li>';
  }
})();
