// 羽毛球賽程紀錄 — 單一資料來源
// 改呢個檔案，再跑 python3 scripts/gen_comps.py 就會重新生成所有詳情頁
//
// type:   "individual" 個人 / "team" 團體
// events: 女單 / 男單 / 女雙 / 男雙 / 混雙
// result: "W" 贏 / "L" 輸 / "BYE" 輪空 / "TBD" 未打或未填
// owner:  "me" 自己 / "pofai" / "yiufai"（隊友；統計只計 me）
// evaluation.scores: 1–5 自評，null = 未評

window.BADMINTON_LOG = {
  updated: "2026-12-01",
  player: "Karina To",
  competitions: [
    {
      id: "2026-11-28-thailand-sawasdee",
      title: "2026.1127-1129 泰國芭堤雅 Sawasdee Cup",
      title_en: "Sawasdee Cup 2026 · Pattaya",
      start: "2026-11-27",
      end: "2026-11-29",
      country: "Thailand",
      city: "Pattaya",
      venue: "待補",
      type: "individual",
      type_note: "個人名義報名",
      events: ["女單", "混雙"],
      partner: "Hung Po Fai（混雙）",
      status: "COMPLETED",
      fee: "待補",
      video: "",
      detail: "comps/2026-11-28-thailand-sawasdee.html",
      links: [],
      note: "賽程表寫 11/27–11/28，你講 11/28–29，日期待確認。女單組別只得三個人報名，其中一個 walkover。",
      schedule: [
        { date: "2026-11-27", time: "待補", no: "#1280", event: "混雙", round: "第一輪", court: "待補", owner: "me", partner: "Hung Po Fai", opponent: "待補", result: "TBD", score: "", note: "晉級先有下一場" },
        { date: "2026-11-27", time: "待補", no: "#1488", event: "混雙", round: "第一輪", court: "待補", owner: "yiufai", partner: "待補", opponent: "待補", result: "TBD", score: "", note: "隊友 Li Yiu Fai" },
        { date: "2026-11-27", time: "待補", no: "#1589", event: "男單", round: "第一輪", court: "待補", owner: "pofai", partner: "—", opponent: "待補", result: "TBD", score: "", note: "隊友 Hung Po Fai" },
        { date: "2026-11-27", time: "待補", no: "#1855", event: "混雙", round: "第二輪", court: "待補", owner: "me", partner: "Hung Po Fai", opponent: "待補", result: "TBD", score: "", note: "贏 #1280 先出賽" },
        { date: "2026-11-27", time: "待補", no: "#1920", event: "男單", round: "第一輪", court: "待補", owner: "yiufai", partner: "—", opponent: "待補", result: "TBD", score: "", note: "隊友 Li Yiu Fai" },
        { date: "2026-11-28", time: "待補", no: "#2006", event: "男單", round: "第二輪", court: "待補", owner: "pofai", partner: "—", opponent: "待補", result: "TBD", score: "", note: "晉級先打" },
        { date: "2026-11-28", time: "待補", no: "#2268", event: "混雙", round: "第三輪", court: "待補", owner: "me", partner: "Hung Po Fai", opponent: "待補", result: "TBD", score: "", note: "贏前兩場先出賽" },
        { date: "2026-11-28", time: "待補", no: "#2317", event: "男單", round: "第二輪", court: "待補", owner: "yiufai", partner: "—", opponent: "待補", result: "TBD", score: "", note: "R1 輪空" },
        { date: "2026-11-28", time: "待補", no: "#2370", event: "女單", round: "R1", court: "待補", owner: "me", partner: "—", opponent: "Xi Li", result: "W", score: "", note: "組別只得三人，其中一人 walkover" },
        { date: "2026-11-28", time: "待補", no: "#2633", event: "女單", round: "R2", court: "待補", owner: "me", partner: "—", opponent: "Xin Yi Brown", result: "TBD", score: "", note: "女單兩場都必打" }
      ],
      evaluation: {
        scores: { footwork: null, technique: null, tactics: null, fitness: null, mental: null },
        context: "女單組別只得三個人報名，其中一個 walkover，剩低嘅對手我唔覺得特別強 —— 所以贏波唔完全係實力差距，要睇清楚自己嘅問題。",
        good: [
          "對球同場地嘅調整做得好：開波前已經摸清風向同球速，落場之後改動快。",
          "風勢極強（順／逆風都好明顯），識得用場地補救：逆風就壓後場、推深；順風就控制力度，用反手接應。",
          "比賽心態穩，冇因為組別細、對面 walkover 而鬆懈。"
        ],
        improve: [
          "啟動時間太慢，要更早 catch 到對手出手，唔好等到球過網先起動。",
          "身體同動作太僵硬：手腳未放鬆，發力唔順，影響連續性同還原。",
          "自評分數未填。"
        ],
        next: [
          "下次熱身加 10 分鐘專項啟動練習（教練抛球／影子步法），目標係第一拍就搶到位置。",
          "大風場地打多幾次，練順風控球同逆風壓後場兩種模式切換。",
          "錄影自己比賽，專門睇啟動同身體放鬆程度。"
        ]
      }
    },
    {
      id: "2026-11-25-sea-team",
      title: "2026.1125 東南亞團體賽",
      title_en: "South East Asia Team Event 2026",
      start: "2026-11-25",
      end: "2026-11-25",
      country: "待補",
      city: "待補",
      venue: "待補",
      type: "team",
      type_note: "以東南亞隊名義出賽",
      events: ["女雙"],
      partner: "Yarni",
      status: "COMPLETED",
      fee: "待補",
      video: "",
      detail: "comps/2026-11-25-sea-team.html",
      links: [],
      note: "團體賽，女雙同 Yarni 拍檔。賽制、對手同賽果待補。",
      schedule: [],
      evaluation: { scores: { footwork: null, technique: null, tactics: null, fitness: null, mental: null }, context: "", good: [], improve: [], next: [] }
    },
    {
      id: "2026-11-20-smash",
      title: "2026.1120 「6-11 Smash」女雙",
      title_en: "6-11 Smash · Women's Doubles",
      start: "2026-11-20",
      end: "2026-11-20",
      country: "待補",
      city: "待補",
      venue: "待補",
      type: "individual",
      type_note: "賽事全名／日期待確認（你寫「Nov 20 6-11 smash」）",
      events: ["女雙"],
      partner: "Vanessa",
      status: "COMPLETED",
      fee: "待補",
      video: "",
      detail: "comps/2026-11-20-smash.html",
      links: [],
      note: "女雙同 Vanessa 拍檔。賽事全名、地點、賽果待補。",
      schedule: [],
      evaluation: { scores: { footwork: null, technique: null, tactics: null, fitness: null, mental: null }, context: "", good: [], improve: [], next: [] }
    },
    {
      id: "2026-10-19-kingfat-cup",
      title: "2026.1019 敬發盃（大埔李福林）",
      title_en: "King Fat Cup 2026 · Tai Po",
      start: "2026-10-19",
      end: "2026-10-19",
      country: "Hong Kong",
      city: "大埔",
      venue: "李福林體育館（待確認）",
      type: "team",
      type_note: "團體賽",
      events: ["單打"],
      partner: "隊友 Sally（團體單打）",
      status: "COMPLETED",
      fee: "待補",
      video: "",
      detail: "comps/2026-10-19-kingfat-cup.html",
      links: [],
      note: "團體賽打單打，隊友 Sally。「1540」暫記為 15:40 開賽，待確認。",
      schedule: [],
      evaluation: { scores: { footwork: null, technique: null, tactics: null, fitness: null, mental: null }, context: "", good: [], improve: [], next: [] }
    },
    {
      id: "2026-09-19-warden-cup",
      title: "2026.0919 會長盃（深水埗體育館）",
      title_en: "Chairman's Cup 2026 · Sham Shui Po",
      start: "2026-09-19",
      end: "2026-09-19",
      country: "Hong Kong",
      city: "深水埗",
      venue: "深水埗體育館",
      type: "team",
      type_note: "你寫「mix」但打女雙，待確認係團體定個人",
      events: ["女雙"],
      partner: "Ranice",
      status: "COMPLETED",
      fee: "待補",
      video: "",
      detail: "comps/2026-09-19-warden-cup.html",
      links: [],
      note: "女雙同 Ranice。原本寫住 mix，但實際係女雙，項目待確認。",
      schedule: [],
      evaluation: { scores: { footwork: null, technique: null, tactics: null, fitness: null, mental: null }, context: "", good: [], improve: [], next: [] }
    },
    {
      id: "2026-09-korea-anyang",
      title: "2026.0903-0908 韓國（首爾／安養）",
      title_en: "Korea Anyang Open 2026",
      start: "2026-09-03",
      end: "2026-09-08",
      country: "Korea",
      city: "安養",
      venue: "待補",
      type: "individual",
      type_note: "個人報名",
      events: ["單打", "女雙"],
      partner: "Pinky（女雙）",
      status: "COMPLETED",
      fee: "₩60,000",
      video: "",
      detail: "comps/2026-09-korea-anyang.html",
      links: [{ label: "旅行日誌：韓國行程", url: "https://karinatkl.github.io/travel-log/trips/2026-09-korea/" }],
      note: "住安養同一間酒店五晚，比賽集中 9/5–9/6。",
      schedule: [
        { date: "2026-09-05", time: "11:30", no: "第十場", event: "單打", round: "分組賽", court: "待補", owner: "me", partner: "—", opponent: "待補", result: "TBD", score: "", note: "" },
        { date: "2026-09-05", time: "12:30", no: "第十四場", event: "單打", round: "分組賽", court: "待補", owner: "me", partner: "—", opponent: "待補", result: "TBD", score: "", note: "" },
        { date: "2026-09-06", time: "09:45", no: "待補", event: "女雙", round: "待補", court: "待補", owner: "me", partner: "Pinky", opponent: "待補", result: "TBD", score: "", note: "" },
        { date: "2026-09-06", time: "11:15", no: "待補", event: "女雙", round: "待補", court: "待補", owner: "me", partner: "Pinky", opponent: "待補", result: "TBD", score: "", note: "" }
      ],
      evaluation: { scores: { footwork: null, technique: null, tactics: null, fitness: null, mental: null }, context: "", good: [], improve: [], next: [] }
    },
    {
      id: "2026-04-taiwan-ymq",
      title: "2026.0408-0415 台灣（YMQ・台北）",
      title_en: "Taiwan YMQ 2026 · Taipei",
      start: "2026-04-08",
      end: "2026-04-15",
      country: "Taiwan",
      city: "台北",
      venue: "待補",
      type: "individual",
      type_note: "待確認",
      events: ["待補"],
      partner: "同行 Fai / Libby / Chicken / TM 等 5 人",
      status: "COMPLETED",
      fee: "待補",
      video: "",
      detail: "comps/2026-04-taiwan-ymq.html",
      links: [{ label: "旅行日誌：台灣行程", url: "https://karinatkl.github.io/travel-log/trips/2026-04-taiwan-ymq/" }],
      note: "七日行程。賽事全名、項目、賽果同檢討都未記錄。",
      schedule: [],
      evaluation: { scores: { footwork: null, technique: null, tactics: null, fitness: null, mental: null }, context: "", good: [], improve: [], next: [] }
    }
  ]
};
