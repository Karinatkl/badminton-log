# Badminton Log — 羽毛球賽程紀錄

Karina 嘅比賽紀錄站：賽事總表、逐場賽程、賽果、開支同賽後檢討。
同 travel-log 分開一個 repo，風格沿用同一套（米白底、卡片、可篩選總表）。

## 頁面

| 路徑 | 內容 |
| --- | --- |
| `index.html` | 賽事總表：統計數字、篩選（年份／狀態／項目／地區）、搜尋 |
| `matches.html` | 全部場次：逐場時間表，由新到舊，包隊友場次 |
| `comps/<id>.html` | 單一賽事詳情：資料卡、賽程表、賽後檢討、開支 |

## 資料來源（唯一）

`data/competitions.js` — 所有賽事同場次都喺呢一個檔案，改完即刻全站更新。

```js
{
  id: "2026-11-thailand-sawasdee",   // 亦係詳情頁檔名
  title: "2026.1127-1128 泰國芭堤雅 Sawasdee Cup",
  start: "2026-11-27", end: "2026-11-28",
  country: "Thailand", city: "Pattaya",
  status: "COMPLETED",               // COMPLETED / ONGOING / NEXT / PLANNING / WATCH / CANCELLED
  events: ["混雙", "女單"],
  partner: "Hung Po Fai（混雙）",
  detail: "comps/2026-11-thailand-sawasdee.html",
  schedule: [ { date, time, no, event, round, court, partner, opponent, result, score, owner, note } ]
}
```

- `result`：`W` 贏 / `L` 輸 / `BYE` 輪空 / `TBD` 未打或未填
- `owner`：`me`（自己）／`pofai`／`yiufai`（隊友）。統計只計 `me`。
- 未知嘅欄位寫 `待補`，頁面會用黃色虛線標住，唔會當係資料。

## 加一場新賽事

1. 喺 `data/competitions.js` 加一個 object（`id` 用 `YYYY-MM-地點`）。
2. 複製 `comps/` 任何一個詳情頁改名，改內容，`detail` 指返去。
3. 本機預覽：`python3 -m http.server 8765`，開 http://localhost:8765/

## 部署

GitHub Pages（repo `Karinatkl/badminton-log`，branch `main`，root 直出，唔需要 build）。
