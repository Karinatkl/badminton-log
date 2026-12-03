#!/usr/bin/env python3
"""由 data/competitions.js 生成 comps/<id>.html 詳情頁。
用法：cd badminton-log && python3 scripts/gen_comps.py
"""
import html
import json
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "data" / "competitions.js"
OUT = ROOT / "comps"

AXES = [
    ("footwork", "步法・啟動"),
    ("technique", "控球・技術"),
    ("tactics", "戰術・場地運用"),
    ("fitness", "體能・恢復"),
    ("mental", "心態・臨場"),
]
TYPE_LABEL = {"individual": "個人", "team": "團體"}
EVENT_CLASS = {"混雙": "ev-mix", "女雙": "ev-double", "男雙": "ev-double",
               "單打": "ev-single", "女單": "ev-single", "男單": "ev-single",
               "團體": "ev-team"}
STATUS_LABEL = {"COMPLETED": "已完賽", "NEXT": "已報名・未打", "ONGOING": "進行中",
                "PLANNING": "計劃中", "WATCH": "關注中", "CANCELLED": "已取消"}
TBD = {"", "待補", "待確認", "待定", "TBD"}


def load_data():
    code = (
        "global.window={};"
        f"require({json.dumps(str(DATA_JS))});"
        "process.stdout.write(JSON.stringify(window.BADMINTON_LOG));"
    )
    out = subprocess.run(["node", "-e", code], capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def esc(v):
    return html.escape(str(v if v is not None else ""), quote=True)


def val(v):
    """未知值顯示為待補標籤。"""
    return f'<span class="tbd">待補</span>' if str(v).strip() in TBD else esc(v)


def short_date(d):
    return d[5:10].replace("-", "/") if d else ""


def score_row(key, label, score):
    if score is None:
        dots = '<span class="tbd">待評</span>'
    else:
        dots = "".join(
            f'<span class="dot{" on" if i < int(score) else ""}"></span>' for i in range(5)
        )
        dots += f'<span class="score-num">{int(score)}/5</span>'
    return f'<div class="axis"><span class="axis-name">{esc(label)}</span><span class="dots">{dots}</span></div>'


def bullets(items, placeholder="待補"):
    if not items:
        return f'<ul><li><span class="tbd">{placeholder}</span></li></ul>'
    return "<ul>" + "".join(f"<li>{esc(x)}</li>" for x in items) + "</ul>"


def schedule_table(c):
    rows = c.get("schedule") or []
    if not rows:
        return ('<table><thead><tr><th>日期</th><th>時間</th><th>場次</th><th>項目</th>'
                '<th>輪次</th><th>場地</th><th>拍檔 / 對手</th><th>賽果</th></tr></thead>'
                '<tbody><tr><td colspan="8"><span class="tbd">待補 —— 未有逐場賽程</span></td></tr></tbody></table>')
    owner_label = {"me": "我", "pofai": "Hung Po Fai", "yiufai": "Li Yiu Fai"}
    body = []
    for m in rows:
        if m.get("owner") == "me":
            who = m.get("opponent")
            partner = m.get("partner")
            detail = []
            if partner and partner not in TBD and partner != "—":
                detail.append(f'搭檔 {esc(partner)}')
            detail.append(f'對 {val(who)}')
            pair = "<br>".join(detail)
        else:
            pair = f'<span class="dim">{esc(owner_label.get(m.get("owner"), m.get("owner")))} 場次</span>'
        res = {"W": '<span class="w">贏</span>', "L": '<span class="l">輸</span>',
               "BYE": '<span class="t">輪空</span>', "N/A": '<span class="t">未打</span>'}.get(m.get("result"), '<span class="tbd">待填</span>')
        body.append(
            f"<tr><td>{esc(short_date(m.get('date')))}</td><td>{val(m.get('time'))}</td>"
            f"<td>{val(m.get('no'))}</td><td>{esc(m.get('event'))}</td><td>{val(m.get('round'))}</td>"
            f"<td>{val(m.get('court'))}</td><td>{pair}</td><td>{res}</td></tr>"
        )
    return ('<table><thead><tr><th>日期</th><th>時間</th><th>場次</th><th>項目</th>'
            '<th>輪次</th><th>場地</th><th>拍檔 / 對手</th><th>賽果</th></tr></thead><tbody>'
            + "".join(body) + "</tbody></table>")


def video_block(c):
    url = (c.get("video") or "").strip()
    if not url:
        return '<p>影片連結 <span class="tbd">待補</span></p>'
    if "youtu" in url:
        embed = url.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/")
        label = esc(c.get("video_label") or "")
        cap = (f'<p class="video-cap"><span class="vlabel">{label}</span> '
               if label else '<p class="video-cap">')
        return (f'<div class="video"><iframe src="{esc(embed)}" loading="lazy" '
                f'allowfullscreen></iframe>' + cap +
                f'<a href="{esc(url)}" rel="noopener">{esc(url)}</a></p></div>')
    return f'<p><a href="{esc(url)}" rel="noopener">{esc(url)}</a></p>'


def page(c):
    ev = c.get("evaluation") or {}
    scores = ev.get("scores") or {}
    events = "".join(
        f'<span class="tag {EVENT_CLASS.get(e, "")}">{esc(e)}</span>' for e in (c.get("events") or [])
    )
    facts = f"""
    <dl class="fact-grid">
      <div class="fact"><dt>比賽日期</dt><dd>{esc(c.get('start'))} – {esc(c.get('end'))}</dd></div>
      <div class="fact"><dt>行程期間</dt><dd>{('<a href="' + esc(c.get('travel_link')) + '" rel="noopener">' + esc(c.get('travel_start')) + ' – ' + esc(c.get('travel_end')) + '</a>') if (c.get('travel_start') and c.get('travel_link')) else ((esc(c.get('travel_start')) + ' – ' + esc(c.get('travel_end'))) if c.get('travel_start') else '<span class="dim">本地賽事</span>')}</dd></div>
      <div class="fact"><dt>城市</dt><dd>{val(c.get('city'))}<small>{val(c.get('country'))}</small></dd></div>
      <div class="fact"><dt>場地</dt><dd>{val(c.get('venue'))}</dd></div>
      <div class="fact"><dt>類型</dt><dd>{esc(TYPE_LABEL.get(c.get('type'), '待補'))}<small>{val(c.get('type_note'))}</small></dd></div>
      <div class="fact"><dt>項目</dt><dd>{' · '.join(esc(e) for e in (c.get('events') or ['待補']))}</dd></div>
      <div class="fact"><dt>拍檔 / 隊友</dt><dd>{val(c.get('partner'))}</dd></div>
      <div class="fact"><dt>報名費</dt><dd>{val(c.get('fee'))}</dd></div>
      <div class="fact"><dt>影片</dt><dd>{'<a href="' + esc(c.get('video')) + '" rel="noopener">睇片</a>' if c.get('video') else '<span class="tbd">待補</span>'}</dd></div>
    </dl>"""

    axes = "".join(score_row(k, label, scores.get(k)) for k, label in AXES)
    links = c.get("links") or []
    related = "".join(f'<li><a href="{esc(l["url"])}" rel="noopener">{esc(l["label"])}</a></li>' for l in links)
    related += '<li>全部場次：<a href="../matches.html">逐場時間表</a></li>'

    return f"""<!DOCTYPE html>
<html lang="zh-HK">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(c.get('title'))}｜Badminton Log</title>
  <link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>
  <header class="site-head">
    <a class="brand" href="../index.html"><span class="dot"></span> Badminton Log</a>
    <nav>
      <a href="../index.html">賽事總表</a>
      <a href="../calendar.html">年曆</a>
      <a href="../matches.html">全部場次</a>
      <a href="../pending.html">待填</a>
      <a href="https://github.com/Karinatkl/badminton-log" rel="noopener">GitHub</a>
    </nav>
  </header>

  <main class="wrap">
    <a class="back" href="../index.html">← 返總表</a>

    <header class="comp-head">
      <h1>{esc(c.get('title'))}</h1>
      <p class="comp-meta">
        <span class="pill" data-status="{esc(c.get('status'))}">{esc(STATUS_LABEL.get(c.get('status'), c.get('status')))}</span>
        <span>{esc(c.get('start'))} – {esc(c.get('end'))}</span>
        <span class="sep">·</span>
        <span>{val(c.get('city'))}, {val(c.get('country'))}</span>
        <span class="tag">{esc(TYPE_LABEL.get(c.get('type'), '—'))}</span>
        {events}
      </p>
    </header>
{facts}
    <div class="prose">
      <blockquote>{esc(c.get('note') or '未有備註。')}</blockquote>

      <h2>1. 賽程 / 成績</h2>
      {schedule_table(c)}

      <h2>2. 賽後檢討</h2>
      <div class="eval-grid">
        <div class="eval-block">
          <h3>賽況</h3>
          {('<p>' + esc(ev['context']) + '</p>') if ev.get('context') else '<p><span class="tbd">待補 —— 講返場波點打、對手水平、賽制</span></p>'}
        </div>
        <div class="eval-block">
          <h3>自評（1 差 – 5 好）</h3>
          {axes}
        </div>
      </div>
      <div class="eval-block">
        <h3>做得好的</h3>
        {bullets(ev.get('good'))}
      </div>
      <div class="eval-block">
        <h3>要改善</h3>
        {bullets(ev.get('improve'))}
      </div>
      <div class="eval-block">
        <h3>下次目標</h3>
        {bullets(ev.get('next'))}
      </div>

      <h2>3. 影片</h2>
      {video_block(c)}

      <h2>4. 相關</h2>
      <ul>{related}</ul>
    </div>
  </main>

  <footer class="site-foot">
    <span>© Karina To · Badminton Log</span>
    <span>最後更新 2026-12-01</span>
  </footer>
</body>
</html>
"""


def main():
    data = load_data()
    OUT.mkdir(exist_ok=True)
    for c in data["competitions"]:
        target = OUT / f"{c['id']}.html"
        target.write_text(page(c), encoding="utf-8")
        print("寫入", target.relative_to(ROOT))


if __name__ == "__main__":
    main()
