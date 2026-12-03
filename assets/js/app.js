/* badminton-log — 由 data/competitions.js 即時渲染 */
(function () {
  const DATA = window.BADMINTON_LOG;
  if (!DATA) return;
  const comps = DATA.competitions || [];

  const EVENT_CLASS = { "混雙": "ev-mix", "女雙": "ev-double", "男雙": "ev-double", "單打": "ev-single", "女單": "ev-single", "男單": "ev-single", "團體": "ev-team" };
  const TYPE_LABEL = { individual: "個人", team: "團體" };
  const STATUS_LABEL = { COMPLETED: "已完賽", NEXT: "已報名・未打", ONGOING: "進行中", PLANNING: "計劃中", WATCH: "關注中", CANCELLED: "已取消" };
  const OWNER_LABEL = { me: "我", pofai: "Hung Po Fai", yiufai: "Li Yiu Fai" };

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const TBD_VALUES = ["", "待補", "待確認", "TBD", "待定"];
  const isTBD = (v) => TBD_VALUES.includes(String(v == null ? "" : v).trim());
  const shortDate = (d) => (d ? d.slice(5, 10).replace("-", "/") : "");
  const yearOf = (d) => (d ? d.slice(0, 4) : "—");
  const tbd = (v) => (isTBD(v) ? '<span class="tbd">待補</span>' : esc(v));

  function myMatches(c) { return (c.schedule || []).filter((m) => (m.owner || "me") === "me"); }
  function record(c) {
    const ms = myMatches(c);
    return {
      total: ms.length,
      w: ms.filter((m) => m.result === "W").length,
      l: ms.filter((m) => m.result === "L").length,
      pending: ms.filter((m) => !["W", "L", "BYE", "N/A"].includes(m.result)).length
    };
  }

  /* ── 統計 ─────────────────────────── */
  function renderStats() {
    const el = document.getElementById("heroStats");
    if (!el) return;
    const all = comps.reduce((acc, c) => {
      const r = record(c);
      acc.total += r.total; acc.w += r.w; acc.l += r.l; acc.pending += r.pending;
      return acc;
    }, { total: 0, w: 0, l: 0, pending: 0 });
    const played = all.w + all.l;
    const rate = played ? Math.round((all.w / played) * 100) + "%" : "—";
    const done = comps.filter((c) => c.status === "COMPLETED").length;
    const upcoming = comps.length - done;
    el.innerHTML = [
      ["賽事", upcoming ? `${done}<small> + ${upcoming}</small>` : done],
      ["出賽場次", all.total || "—"],
      ["勝 / 負", played ? `${all.w} / ${all.l}` : "待填"],
      ["勝率", rate]
    ].map(([k, v]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join("");
  }

  /* ── 總表 ─────────────────────────── */
  function compRow(c) {
    const r = record(c);
    const result = r.w + r.l > 0
      ? `<span class="w">${r.w}</span> · <span class="l">${r.l}</span>`
      : `<span class="t">待填</span>`;
    const events = (c.events || []).map((e) => `<span class="tag ${EVENT_CLASS[e] || ""}">${esc(e)}</span>`).join("");
    const link = c.detail
      ? `<a class="detail" href="${esc(c.detail)}">睇詳情 →</a>`
      : `<span class="dim">未寫</span>`;
    const place = `${isTBD(c.city) ? "待補" : esc(c.city)}${c.venue && !isTBD(c.venue) ? `<span class="en">${esc(c.venue)}</span>` : ""}`;
    return `<tr data-status="${esc(c.status)}" data-type="${esc(c.type || "")}" data-events="${esc((c.events || []).join("|"))}" data-country="${esc(c.country)}" data-year="${yearOf(c.start)}"
      data-search="${esc([c.title, c.title_en, c.city, c.venue, c.country, (c.events || []).join(" "), c.partner, c.note].join(" "))}">
      <td class="nowrap">${esc(shortDate(c.start))}<span class="dim"> – ${esc(shortDate(c.end))}</span>${
        c.travel_start ? `<span class="en">行程 ${esc(shortDate(c.travel_start))}–${esc(shortDate(c.travel_end))}</span>` : ""}</td>
      <td>
        <a class="comp-link" href="${esc(c.detail || "#")}">${esc(c.title)}</a>
        <span class="en">${esc(c.title_en || "")}</span>
      </td>
      <td>${place}</td>
      <td><span class="tag">${esc(TYPE_LABEL[c.type] || "—")}</span></td>
      <td>${events}</td>
      <td class="num">${r.total || '<span class="dim">—</span>'}</td>
      <td class="wl">${result}</td>
      <td>${link}</td>
    </tr>`;
  }

  function renderTable() {
    const tbody = document.getElementById("compBody");
    if (!tbody) return;
    const sorted = comps.slice().sort((a, b) => (a.start < b.start ? 1 : -1));
    tbody.innerHTML = sorted.length
      ? sorted.map(compRow).join("")
      : `<tr><td colspan="8"><p class="empty">仲未有賽事紀錄。</p></td></tr>`;

    const q = document.getElementById("q");
    const fs = ["f-status", "f-type", "f-events", "f-country", "f-year"].map((id) => document.getElementById(id));
    const count = document.getElementById("count");
    const empty = document.getElementById("empty");
    if (!q) return;

    function apply() {
      const term = (q.value || "").trim().toLowerCase();
      let shown = 0;
      const rows = tbody.querySelectorAll("tr");
      rows.forEach((tr) => {
        const key = (s) => tr.dataset[s.id.replace("f-", "")] || "";
        const ok = (!term || (tr.dataset.search || "").toLowerCase().includes(term)) &&
          fs.every((s) => !s.value || key(s).split("|").includes(s.value));
        tr.hidden = !ok;
        if (ok) shown++;
      });
      if (count) count.textContent = `${shown} / ${rows.length} 個賽事`;
      if (empty) empty.hidden = shown > 0;
    }
    q.addEventListener("input", apply);
    fs.forEach((s) => s && s.addEventListener("change", apply));
    apply();
  }

  /* ── 全部場次 ─────────────────────── */
  function renderMatches() {
    const host = document.getElementById("matchList");
    if (!host) return;
    const groups = comps
      .filter((c) => (c.schedule || []).length)
      .sort((a, b) => (a.start < b.start ? 1 : -1));

    if (!groups.length) {
      host.innerHTML = `<p class="empty">仲未有場次紀錄。</p>`;
      return;
    }
    host.innerHTML = groups.map((c) => {
      const rows = c.schedule
        .slice()
        .sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")))
        .map((m) => {
          const r = m.result;
          const resultTxt = r === "W" ? '<span class="w">贏</span>' : r === "L" ? '<span class="l">輸</span>' : r === "BYE" ? '<span class="t">輪空</span>' : r === "N/A" ? '<span class="t">未打</span>' : '<span class="t">待填</span>';
          const parts = [
            OWNER_LABEL[m.owner || "me"],
            m.round,
            m.partner && !isTBD(m.partner) && m.partner !== "—" ? `搭檔 ${m.partner}` : "",
            m.opponent && !isTBD(m.opponent) ? `對 ${m.opponent}` : "",
            m.court && !isTBD(m.court) ? `場地 ${m.court}` : "",
            m.note
          ].filter(Boolean);
          return `<div class="mrow">
            <div class="when">${esc(shortDate(m.date))} ${isTBD(m.time) ? "" : esc(m.time)}</div>
            <div class="what"><b>${esc(m.event)}</b> <span class="dim">${esc(m.no)}</span><small>${esc(parts.join("｜"))}</small></div>
            <div class="wl">${resultTxt}</div>
            <div class="wl">${m.score ? `<span class="dim">${esc(m.score)}</span>` : ""}</div>
          </div>`;
        }).join("");
      return `<div class="mgroup">${esc(c.title)}</div>${rows}`;
    }).join("");
  }

  /* ── 篩選選項（由資料自動生成）───── */
  function populateFilters() {
    const map = {
      "f-year": (c) => yearOf(c.start),
      "f-status": (c) => c.status,
      "f-type": (c) => c.type,
      "f-events": (c) => (c.events || []).join("|"),
      "f-country": (c) => c.country
    };
    Object.keys(map).forEach((id) => {
      const sel = document.getElementById(id);
      if (!sel) return;
      const vals = [...new Set(
        comps.flatMap((c) => String(map[id](c) || "").split("|"))
          .map((v) => v.trim())
          .filter((v) => v && !isTBD(v))
      )].sort();
      vals.forEach((v) => {
        const o = document.createElement("option");
        o.value = v;
        o.textContent = id === "f-type" ? (TYPE_LABEL[v] || v) : id === "f-status" ? (STATUS_LABEL[v] || v) : v;
        sel.appendChild(o);
      });
      if (vals.length <= 1) sel.style.display = "none";
    });
  }

  populateFilters();
  renderStats();
  renderTable();
  renderMatches();

  const upd = document.getElementById("updated");
  if (upd && DATA.updated) upd.textContent = DATA.updated;
})();
