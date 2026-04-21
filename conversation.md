# 對話紀錄：課程查詢系統開發

## 2026-04-12 星期日

### 專案初始化與資料庫建置
- **使用者**：要求測試執行 `database/schema.sql`。
- **Gemini CLI**：
    1. 建立 `course_db` 資料庫。
    2. 執行 `schema.sql` 建立 `courses` 與 `course_schedules` 表。
    3. 執行 `seed.sql` 匯入 7 筆測試資料。
    4. 解決編碼問題（BIG5 轉 UTF8）。

### 第一階段：後端開發 (Backend)
- **Gemini CLI**：
    1. 初始化 Node.js + Express + TypeScript 專案。
    2. 實作 `GET /api/courses` 基礎查詢 API。
    3. **進階功能**：擴展搜尋篩選器（關鍵字、系所、年級、必/選修）與課程詳情（含上課時段）API。
    4. **BUG 修復**：修正年級型別檢查邏輯，將 500 錯誤改為友善的 400 錯誤。
    5. **驗證**：通過整合測試，確認資料流正確。

### 第二階段：前端開發 (Frontend)
- **Gemini CLI**：
    1. **初始化**：建立 Vite + React + TypeScript 專案，並配置 API 代理。
    2. **元件實作**：
        - `Header`：標題與副標題。
        - `SearchFilterBar`：動態搜尋與篩選列。
        - `CourseCard`：課程摘要卡片，包含停開課程提示。
        - `CourseDetailModal`：課程詳情與時段表格彈窗。
    3. **樣式設計**：使用 Vanilla CSS 打造現代化介面（漸層背景、陰影、響應式設計）。
    4. **狀態管理**：使用 `useState`, `useEffect` 整合 API 資料流與搜尋優化 (Debounce)。

### 第三階段：整體整合測試與完工
- **Gemini CLI**：
    1. 同時啟動前後端伺服器（Port 3000 & 5173）。
    2. 驗證前端代理 `/api` 請求至後端成功。
    3. 確認所有功能（搜尋、篩選、詳情查看）運作正常且無 BUG。
    4. **進度歸檔**：建立並更新 `GEMINI.md` 作為專案最終狀態紀錄。

---
**專案成果：**
- 前端：http://localhost:5173
- 後端：http://localhost:3000
- 狀態：開發完成並通過驗證。
