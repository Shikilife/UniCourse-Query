# 課程查詢系統 - 開發進度總結 (2026-04-12)

本文件詳細紀錄今日開發歷程，作為後續開發的基礎與參考。

## 1. 資料庫建置與修正 (PostgreSQL)
- **資料庫建立**：成功建立名為 `course_db` 的 PostgreSQL 資料庫。
- **編碼錯誤修正**：
  - 解決了執行 `schema.sql` 時遇到的 `BIG5` 與 `UTF8` 編碼衝突問題。
  - 透過環境變數 `$env:PGCLIENTENCODING='UTF8'` 強制指定客戶端編碼，確保中文字元（如課程名稱、老師姓名）正確匯入。
- **架構實作**：
  - `courses` 表：存儲課程代碼、名稱、老師、學分、人數限制等。
  - `course_schedules` 表：存儲課程與上課時段（星期、節次、教室）的關聯。
  - **索引優化**：針對 `course_code`, `course_name`, `teacher_name` 等欄位建立搜尋索引。
- **測試資料**：執行 `seed.sql` 成功匯入 7 筆包含不同系所（資工、電機、外語、通識）的測試課程資料。

## 2. 後端開發 (Express + TypeScript)
- **專案初始化**：於 `backend/` 目錄建立 Node.js 環境，配置 TypeScript 轉譯與開發腳本 (`npm run dev`)。
- **連線池設定**：使用 `pg` 套件建立連線池，並透過 `.env` 安全管理資料庫密鑰。
- **進階 API 實作**：
  - `GET /api/courses`：實作動態 SQL 查詢，支援關鍵字、系所、年級、必/選修等多重篩選。
  - `GET /api/courses/:id`：實作跨表查詢，同步獲取課程基本資訊與詳細排課時段。
- **錯誤處理優化**：修正了查詢參數型別錯誤導致伺服器崩潰的 BUG，加入 `400 Bad Request` 與 `404 Not Found` 友善回應。

## 3. 前端開發 (Vite + React + TypeScript)
- **專案初始化**：使用 Vite 初始化 `frontend/` 專案，採用 React 18 與 TypeScript。
- **開發伺服器配置**：於 `vite.config.ts` 設定 `server.proxy` 代理，將前端 `/api` 請求無縫轉發至後端伺服器 (Port 3000)。
- **元件化設計**：
  - **Header**：現代化視覺標頭。
  - **SearchFilterBar**：整合搜尋框與多功能下拉篩選器。
  - **CourseCard**：資訊導向的卡片設計，包含狀態徽章。
  - **CourseDetailModal**：美觀的彈出視窗，清晰展示排課與課程簡介。
- **UI/UX 優化**：
  - 使用 **Vanilla CSS** 實作漸層背景、磨砂玻璃效果、以及流暢的卡片懸停動畫。
  - 實作 **Debounce** 搜尋邏輯，提升使用者輸入體驗。

## 4. 系統整合測試
- **連通性驗證**：前端已成功透過代理與後端通訊，並能正確解析與顯示資料。
- **功能驗證**：搜尋篩選器、彈窗詳情、錯誤提示皆運作正常。

---
**下次開發啟點：**
- 前端伺服器：`http://localhost:5173`
- 後端伺服器：`http://localhost:3000`
- API 端點：`/api/courses`
---
*此進度紀錄於 2026-04-12 由 Gemini CLI 自動生成並確認。*
