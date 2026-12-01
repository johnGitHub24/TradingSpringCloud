# TradingSpringCloud 操作手冊（自動截圖 · EOS 機制 5）

真開埠後由 Puppeteer 依劇本操作畫面、紅框標註並產出 HTML／Markdown。**不進** `scripts/check.ps1`。

## 產生

```powershell
.\gradlew.bat :gateway:bootRun        # :8080（下游 :loop-service 8081／:order-service 8082 為選配）
.\docs\run-manual.ps1          # 或 -Headed／-Open／-InstallDeps
.\gradlew.bat :gateway:bootRun        # 重啟，processResources 把手冊複製到 static/manual
```

## 檔案

| 路徑 | 說明 |
|------|------|
| `flows.mjs` | 劇本（唯一真相；`config.baseUrl` 決定截圖網址） |
| `build-manual.mjs` | 通用執行器＋渲染（callout 可設 `optional: true`；`traceKey` 目前不使用） |
| `操作手冊.html`／`.md` | 產物（尚未產生時為佔位頁；可提交） |
| `shots/*.png` | 步驟截圖；`00-overview.png`＝導覽圖；`_fail-*.png` 為失敗除錯圖（已 gitignore） |

Minimal 版劇本：Gateway 落地頁三張卡片（Feign 聚合／兩個 Gateway 代理）；下游沒起來時卡片顯示錯誤 JSON，仍可產生手冊。

名詞小辭典：`/docs/glossary.html`（導覽列／連結列最前，`nav-glossary`）；操作手冊按鈕 `nav-manual` 緊接其後。

規則：`EngineeringOS/eos-minimal/knowledge/new-project-docs-matrix.md` §機制 5；金樣 FinTechDemo（Vite）／TradingWebSocket（同埠）。