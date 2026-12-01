// Traditional Chinese catalog. Keep message keys aligned with en.ts.
// Keep a literal default export: the build precompiles it (see vite.config.ts).
export default {
  "common": {
    "labelSeparator": "：",
    "language": { "label": "網站語言" },
    "skipToContent": "跳至主要內容",
    "opensInNewTab": "（在新分頁開啟）",
    "footer": "© {year} Fay Chung。以 Vue 3 與 TypeScript 打造。",
    "backHome": "返回首頁",
    "nav": {
      "home": "首頁",
      "projects": "精選專案",
      "experience": "工作經歷",
      "skills": "核心技術",
      "contact": "聯絡與條件"
    },
    "navbar": {
      "mainNavigation": "主要導覽選單",
      "mobileNavigation": "行動版導覽選單",
      "downloadResume": "下載履歷 PDF",
      "downloadResumePdf": "下載履歷 PDF",
      "mobileDownloadResume": "下載履歷 (PDF)",
      "preparing": "準備中…",
      "preparingResume": "準備履歷中…",
      "printFrameTitle": "完整履歷列印預覽",
      "closeMenu": "關閉選單",
      "openMenu": "開啟選單"
    },
    "contact": {
      "label": "複製信箱",
      "copyEmail": "複製電子郵件地址：{email}",
      "emailCopied": "已複製電子郵件地址"
    },
    "theme": {
      "switchToLight": "切換為淺色主題",
      "switchToDark": "切換為深色主題"
    },
    "metadata": {
      "description": "Fay Chung — 資深前端工程師，具備四年以上 Vue 3、React、TypeScript 與 Node.js 實戰開發經驗。",
      "homeTitle": "Fay Chung {'|'} 資深前端工程師",
      "resumeTitle": "完整履歷 {'|'} Fay Chung",
      "notFoundTitle": "404 找不到頁面 {'|'} Fay Chung"
    }
  },
  "hero": {
    "role": "資深前端工程師 · 台北混合辦公",
    "summary": "具備四年以上現代前端架構經驗（Vue 3 / React / TypeScript），並具 Node.js 後端基礎。熱衷運用新工具與清晰規格，把想法化為使用者看得到的產品成果。",
    "viewResume": "線上瀏覽完整履歷",
    "spec": {
      "tenureLabel": "年資與職級",
      "tenureValue": "2021–2026 · 升遷資深前端",
      "stackLabel": "核心技術",
      "stackValue": "Vue 3 · React · TypeScript · Node.js",
      "emailLabel": "聯絡信箱",
      "modeLabel": "工作模式",
      "modeValue": "大台北混合辦公 · 跨時區遠端經驗"
    }
  },
  "projects": {
    "heading": "精選實績與個人專案",
    "switcherLabel": "檢視精選實績",
    "scratchTicketBoard": {
      "title": "Scratch Ticket Board",
      "badge": "個人專案 · npm & GitHub",
      "shortMeta": "React · TypeScript · Node.js · 已發布至 npm",
      "summary": "為使用 coding agent 的開發流程打造唯讀看板，集中呈現本機 Markdown 工單的系列進度、依賴關係與符合前置條件的決策工單。",
      "labels": {
        "features": "主要功能：",
        "stack": "使用技術：",
        "outcome": "交付成果：",
        "npm": "npm 套件：",
        "github": "GitHub 原始碼："
      },
      "features": "支援搜尋、狀態篩選與繁中／英文切換，可複製文件路徑或在 VS Code 開啟工單；不編輯工單、變更狀態或啟動代理。",
      "stack": "React、TypeScript、Node.js、Vite；以 Vitest、Playwright 建立測試。",
      "outcome": "發布至 npm，提供 CLI 啟動方式、工單格式文件與使用說明。",
      "previewAlt": "Scratch Ticket Board 英文介面：搜尋與狀態篩選、各工單系列的結案數量，以及文件路徑複製功能。",
      "previewCaption": "Scratch Ticket Board 實際操作畫面（英文介面）",
      "openPreview": "檢視原始截圖"
    },
    "mountainDog": {
      "title": "Mountain Dog",
      "badge": "個人專案 · Android",
      "shortMeta": "TypeScript · Vite · Capacitor · 4 天 / 12 份 ADR",
      "summary": "獨立開發的 Android 文字餵食遊戲：輸入任何文字當食物，把伯恩山犬餵得和山一樣大。",
      "period": "2026 年 11 月起 · Google Play 封閉測試中",
      "labels": {
        "approach": "開發方式：",
        "stack": "使用技術：",
        "outcome": "成果：",
        "link": "遊戲網站："
      },
      "approach": "一人負責產品定義、架構決策與驗收，以規格、工票與架構決策紀錄（ADR）引導 AI coding agent 實作。",
      "stack": "TypeScript、Vite、Capacitor（Android）",
      "outcome": "4 天從第一個 commit 到送審 Google Play 封閉測試；記錄 12 份架構決策。",
      "livePrompt": "本頁以規格摘要呈現；若想檢視遊戲實機畫面與完整介紹，請前往遊戲網站。",
      "visitSite": "前往 Mountain Dog 遊戲網站查看畫面"
    },
    "vue3Rebuild": {
      "title": "Vue 2 → Vue 3 產品重建",
      "badge": "商業產品 · 3 人前端團隊",
      "shortMeta": "Vue 3 · Pinia · RxJS · WebSocket · 2021–2026",
      "summary": "作為三名前端工程師之一，沿用既有產品架構，參與將 Vue 2 網站以 Vue 3 重建，並實作設計師更新後的品牌視覺與互動，依預定時程上線。",
      "readFull": "往下檢視完整工作經歷與協作細節"
    }
  },
  "experience": {
    "heading": "工作經歷",
    "employer": "前公司（名稱不公開）",
    "period": "2021 年 12 月–2026 年 5 月",
    "roles": "前端工程師 → 資深前端工程師",
    "promotion": "在職期間升遷",
    "projectTitle": "既有產品版本升級與 Vue 3 重建",
    "projectSummary": "作為三名前端工程師之一，沿用既有產品架構，參與將 Vue 2 網站以 Vue 3 重建，並實作設計師更新後的品牌視覺與互動。",
    "outcome": "新版依預定時程上線。",
    "labels": {
      "delivery": "功能模組交付：",
      "requirements": "規格釐清：",
      "api": "API 協作：",
      "verification": "交付驗證："
    },
    "delivery": "以功能為單位整合畫面、操作流程與 API 串接，交付可整合至網站路由的模組化頁面，並維護跨頁共用元件。使用 Pinia 管理狀態、RxJS 處理後端非同步資料變化，以及 WebSocket 接收即時互動訊息。",
    "requirements": "核對既有文件、線上操作與新版設計的差異，與 PM、設計師共同確認新版流程及所需的新元件與 API，並修正過時規格。",
    "api": "提出前端資料需求並定義預期接收的資料結構，與後端共同確認；由後端實作 API，再由我完成前端串接。",
    "verification": "親自比對 Figma 設計稿並檢查跨瀏覽器行為，再交由設計師與 QA 驗收。單元測試由前端團隊共同訂定。"
  },
  "skills": {
    "heading": "核心技術與實證",
    "subtitle": "主力技術皆對應實際商業產品或獨立交付專案，輔以跨領域設計協作與持續進修。",
    "categories": {
      "frontend": {
        "title": "前端核心生態",
        "typescript": "TypeScript（強型別安全）",
        "browserCompatibility": "瀏覽器差異對策"
      },
      "backend": {
        "title": "後端與資料",
        "websocket": "WebSocket 即時通訊"
      },
      "design": {
        "title": "UI/UX 與 QA",
        "figma": "Figma 協作",
        "responsive": "響應式排版（RWD）"
      }
    },
    "proof": {
      "heading": "技術在專案中的實際應用",
      "vueTitle": "Vue 2 → Vue 3 產品重建",
      "vueDetail": "以 Vue 3 實作模組化路由頁面與共用元件，Pinia 管理頁面狀態，RxJS 處理後端非同步資料流，WebSocket 接收即時互動訊息。",
      "vueLink": "檢視工作經歷",
      "toolTitle": "Scratch Ticket Board",
      "toolDetail": "以 React 與 TypeScript 實作本機 Markdown 工單唯讀看板，並以 Node.js 封裝 CLI 與 HTTP 服務發布至 npm。",
      "toolLink": "檢視專案與截圖",
      "appTitle": "Mountain Dog（Android）",
      "appDetail": "以 TypeScript、Vite 與 Capacitor 獨立封裝 Android 遊戲，透過規格與 12 份 ADR 引導實作並送審封閉測試。",
      "appLink": "前往遊戲網站"
    },
    "beyond": {
      "heading": "進修與其他技術經驗",
      "uxCourse": "Google UX Design Certificate：修習中，學習 UI/UX 設計以提升與設計師協作的能力。",
      "tauri": "Tauri：目前用於開發中的個人專案。",
      "flutter": "Flutter：曾用於前一份工作的專案。",
      "capacitor": "Capacitor：用於個人專案 Mountain Dog（Android）。",
      "python": "Python：大學時主要使用，近年較少接觸。"
    }
  },
  "contact": {
    "heading": "聯絡與工作條件",
    "lead": "目前開放資深前端工程師職缺洽談，歡迎直接來信或下載完整 A4 履歷。",
    "copyButton": "複製信箱",
    "resumeLink": "開啟完整履歷頁（/resume）",
    "links": {
      "github": "個人專案與程式碼",
      "linkedin": "專業經歷與職業人脈",
      "cake": "線上履歷與聯絡"
    },
    "conditions": {
      "locationLabel": "居住地點",
      "locationValue": "台灣 台北（短期無搬遷規劃）",
      "modeLabel": "工作型態",
      "modeValue": "偏好混合式辦公",
      "commuteLabel": "通勤範圍",
      "commuteValue": "大台北地區大眾運輸與自行車可達的地點",
      "remoteLabel": "協作經驗",
      "remoteValue": "具備跨地點、跨時區的遠端協作經驗"
    }
  },
  "resume": {
    "toolbar": {
      "print": "列印 / 儲存為 PDF"
    },
    "profile": {
      "title": "資深前端工程師",
      "summary": "專注於現代前端架構（Vue 3 / React / TypeScript），具備四年以上產品開發與跨領域協作經驗，重視清晰的程式碼架構、使用者體驗與溝通效率。"
    },
    "concise": {
      "location": "台灣 台北",
      "projectTitle": "個人專案",
      "developmentTitle": "進修與補充經驗",
      "uxCourse": "Google UX Design Certificate：修習中，學習 UI/UX 設計以提升與設計師協作的能力。",
      "tauri": "目前用於開發中的個人專案。",
      "flutter": "曾用於前一份工作的專案。",
      "workTitle": "工作條件",
      "work": "短期無搬遷規劃，偏好混合式辦公。通勤範圍為大台北地區大眾運輸與自行車可達的地點。",
      "remoteExperience": "具備遠端協作經驗，能與跨地點、跨時區的同事合作。"
    },
    "project": {
      "delivery": "整合畫面、操作流程與 API 串接為可整合至網站路由的功能頁面，維護跨頁共用元件；使用 Pinia 管理狀態、RxJS 處理後端非同步資料變化、WebSocket 接收即時互動訊息。",
      "requirements": "釐清文件、線上操作與新版設計的差異，與 PM、設計師共同確認新版流程並修正過時規格。",
      "api": "定義前端資料需求與預期結構，與後端共同確認；由後端實作 API，本人完成串接。",
      "verification": "親自比對 Figma 設計稿並檢查跨瀏覽器行為，再交由設計師及 QA 驗收。"
    }
  },
  "notFound": {
    "title": "找不到此頁面",
    "description": "抱歉，您所尋找的頁面不存在或已被移動。請檢查網址或點擊下方按鈕返回首頁。"
  }
}
