# Badminton Log — 羽毛球賽程紀錄

Karina 嘅比賽紀錄站：賽事總表、逐場賽程、賽果、賽後檢討（含自評）同影片。
獨立 repo：**https://github.com/Karinatkl/badminton-log** ・ 網站：**https://karinatkl.github.io/badminton-log/**

## 頁面

| 路徑 | 內容 |
| --- | --- |
| `index.html` | 賽事總表：統計、篩選（年份／個人或團體／項目／地區）、搜尋 |
| `calendar.html` | 年度賽事年曆：12 個月月曆，賽事日着色（綠＝個人、琥珀＝團體），撳格仔跳詳情 |
| `matches.html` | 全部場次：逐場時間表，包隊友場次 |
| `comps/<id>.html` | 單一賽事詳情：資料卡、賽程、賽後檢討、影片、相關連結 |

## 資料同欄位

唯一來源 `data/competitions.js`；詳情頁由 `scripts/gen_comps.py` 依同一份資料生成。

```js
{
  id: "2026-11-28-thailand-sawasdee",
  title / title_en,
  start / end,
  country / city / venue,        // venue = 場館或地址
  type: "individual" | "team",   // 個人 / 團體
  type_note,                     // 例如「以東南亞隊名義出賽」
  events: ["女單", "混雙"],   // 單打＝女單，唔再分開
  partner,                       // 拍檔 / 隊友
  status, fee, video,            // video = YouTube 或任何連結
  note, links, schedule,
  evaluation: {
    scores: { footwork, technique, tactics, fitness, mental },  // 1–5，null = 未評
    context, good: [], improve: [], next: []
  }
}
```

賽後檢討分五個自評維度（步法・啟動／控球・技術／戰術・場地運用／體能・恢復／心態・臨場），
加三欄文字：做得好的、要改善、下次目標。

- `result`：`W` 贏 / `L` 輸 / `BYE` 輪空 / `TBD` 未填
- `owner`：`me` 自己 / `pofai` / `yiufai`（統計只計 `me`）
- 未知欄位寫 `待補`，頁面會用黃色虛線標住

## 更新流程

1. 改 `data/competitions.js`
2. `python3 scripts/gen_comps.py`（重生詳情頁）
3. `git add -A && git commit -m "..." && git push`
4. 本機預覽：`python3 -m http.server 8765` → http://localhost:8765/

## 部署

GitHub Pages：branch `main`，root 直出，唔需要 build（純靜態）。
