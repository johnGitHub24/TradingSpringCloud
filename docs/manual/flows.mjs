/**
 * 【職責】TradingSpringCloud Gateway 落地頁操作手冊劇本（自動截圖＋紅框標註）。
 * 【技巧】只框 Gateway :8080 靜態首頁（Vue ESM via CDN）；下游 loop/order 沒起來時按鈕仍會回應（錯誤 JSON），
 *        劇本只等「回應出現」不要求 2xx，所以 Minimal 版不依賴三服務全開。
 * 【概念】EOS 機制 5（同埠靜態）：Gateway 代理 vs OpenFeign 聚合教學；真開埠後 .\docs\run-manual.ps1 重產。
 * 全綠 Demo 需先起 :loop-service(8081)、:order-service(8082)、:gateway(8080)。
 */

export const config = {
  baseUrl: 'http://localhost:8080',
  readySelector: '[data-testid="nav-glossary"]'
};

export const meta = {
  title: 'TradingSpringCloud 操作手冊',
  subtitle: 'Gateway 代理 vs OpenFeign 聚合：落地頁三張卡片（自動截圖產生）',
  home: '/',
  prereq: [
    { item: '網址', value: 'http://localhost:8080/', note: 'Gradle `:gateway:bootRun`（勿對 *Application 綠箭頭）' },
    { item: '下游', value: ':8081 loop-service／:8082 order-service', note: '選配：沒起來時卡片顯示錯誤 JSON，不影響手冊產生' },
    { item: '驗證', value: 'check.ps1', note: '單元＋整合不進本手冊' }
  ]
};

export const chapters = [
  { id: 'start', title: '開始：Gateway 落地頁' },
  { id: 'calls', title: '三種呼叫：Feign 聚合與 Gateway 代理' }
];

export const outcomes = [];

export const steps = [
  {
    id: 'overview',
    chapter: 'start',
    title: '落地頁全貌',
    shot: 'full',
    async run({ ui }) {
      await ui.open('/');
    },
    callouts: [
      { sel: '[data-testid="nav-glossary"]', text: '名詞小辭典：專有名詞白話表（連結列最前）' },
      { sel: '[data-testid="nav-manual"]', text: '操作手冊：新分頁開啟本手冊' },
      { sel: '.row.g-3 > div:nth-child(1) .card', text: 'OpenFeign 聚合：Gateway 同時呼叫 loop＋order 再合併' },
      { sel: '.row.g-3 > div:nth-child(2) .card', text: 'Gateway 代理（Loop）：只轉發，不改回應' },
      { sel: '.row.g-3 > div:nth-child(3) .card', text: 'Gateway 代理（Order）：只轉發，不改回應' },
      { sel: '.alert.alert-info', text: '先決條件：三個服務的埠與啟動順序' }
    ],
    purpose: '一頁看懂教學主軸：聚合（Feign）與代理（Gateway MVC）兩種做法並排比較。',
    ops: ['開啟 http://localhost:8080/', '確認三張卡片與提示列'],
    expect: '首頁載入；三張卡片與兩個教學連結可見。',
    cases: [],
    api: 'GET /（靜態首頁）',
    traceKey: null
  },
  {
    id: 'dashboard',
    chapter: 'calls',
    title: 'OpenFeign 聚合：GET /api/v1/dashboard',
    shot: 'full',
    async run({ ui, state }) {
      const r = await ui.clickAndWait('.row.g-3 > div:nth-child(1) button', (u) => u.includes('/api/v1/dashboard'));
      state.dashboardStatus = r.status;
    },
    callouts: [
      { sel: '.row.g-3 > div:nth-child(1) button', text: '送出聚合請求' },
      { sel: '.row.g-3 > div:nth-child(1) pre', text: '回傳 JSON：loop＋order 合併結果（下游未啟動時為錯誤內容）' }
    ],
    purpose: '聚合＝Gateway 自己用 Feign 呼叫多個服務並組裝回應，與純轉發不同。',
    ops: ['按「GET /api/v1/dashboard」', '讀下方 JSON'],
    expect: (s) => `HTTP ${s.dashboardStatus ?? '?'}；下游全開時為 200 且含兩服務資料。`,
    cases: [],
    api: 'GET /api/v1/dashboard',
    traceKey: null
  },
  {
    id: 'proxy',
    chapter: 'calls',
    title: 'Gateway 代理：/proxy/loop/trust 與 /proxy/orders/1001',
    shot: 'full',
    async run({ ui, state }) {
      const a = await ui.clickAndWait('.row.g-3 > div:nth-child(2) button', (u) => u.includes('/proxy/loop/trust'));
      const b = await ui.clickAndWait('.row.g-3 > div:nth-child(3) button', (u) => u.includes('/proxy/orders/1001'));
      state.proxyLoop = a.status;
      state.proxyOrder = b.status;
    },
    callouts: [
      { sel: '.row.g-3 > div:nth-child(2) button', text: '代理 Loop：/proxy/loop/trust' },
      { sel: '.row.g-3 > div:nth-child(2) pre', text: 'Loop 服務原樣回應' },
      { sel: '.row.g-3 > div:nth-child(3) button', text: '代理 Order：/proxy/orders/1001' },
      { sel: '.row.g-3 > div:nth-child(3) pre', text: 'Order 服務原樣回應' }
    ],
    purpose: '代理＝Gateway MVC 依路徑前綴轉發，後端回什麼就是什麼。',
    ops: ['按 Loop 卡片按鈕', '按 Order 卡片按鈕'],
    expect: (s) => `Loop HTTP ${s.proxyLoop ?? '?'}／Order HTTP ${s.proxyOrder ?? '?'}；下游全開時皆 200。`,
    cases: [],
    api: 'GET /proxy/loop/trust、GET /proxy/orders/1001',
    traceKey: null
  }
];
