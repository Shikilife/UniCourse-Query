# 專案啟動日誌：課程查詢系統 (Day 1 Setup)

## 📅 日期：2026-04-12

### 1. 資料庫建置與修正 (Database Layer)
- **資料庫建立**：
    - 建立 `course_db` 資料庫。
    - 執行 `database/schema.sql` 建立核心資料表：`courses` (課程主表) 與 `course_schedules` (排課時段表)。
    - 建立搜尋效能索引：`idx_course_code`, `idx_course_name`, `idx_teacher_name`, `idx_is_closed`。
- **資料匯入與編碼處理**：
    - 匯入 `database/seed.sql` 內 7 筆測試資料。
    - **技術突破**：解決了 PostgreSQL 匯入時產生的 `BIG5` 字元衝突錯誤。
    - **解決方案**：透過 PowerShell 指定 `$env:PGCLIENTENCODING='UTF8'` 完成正確編碼的資料寫入。

### 2. 後端開發 (API Layer)
- **技術棧**：Node.js (Express) + TypeScript。
- **基礎設施**：
    - 初始化 `backend/` 專案，設定 `tsconfig.json`。
    - 設定 `pg` 資料庫連線池與 `.env` 環境變數。
- **API 開發**：
    - `GET /api/courses`：實作動態查詢 API，支援 `keyword`, `department`, `grade`, `required_type` 篩選參數。
    - `GET /api/courses/:id`：實作單一課程詳情查詢，整合課程基本資訊與排課時段資料。
- **品質管控**：
    - 修正了非數字年級參數 (`grade`) 導致伺服器 500 錯誤的 BUG，並加入 `400 Bad Request` 驗證。
    - 驗證 `404 Not Found` 回應。

### 3. 前端開發 (UI Layer)
- **技術棧**：React (TypeScript) + Vite。
- **專案建置**：
    - 初始化 `frontend/` 專案，配置 `vite.config.ts` 的 Proxy 代理功能（轉發 `/api` 至 `localhost:3000`）。
- **元件實作**：
    - **Header**：現代化風格標題列。
    - **SearchFilterBar**：支援即時搜尋與多層次下拉篩選器。
    - **CourseCard**：資訊卡片，整合學分、名額與必選修狀態。
    - **CourseDetailModal**：磨砂玻璃效果的詳情彈窗，動態展示排課細節。
- **樣式設計**：
    - 採用純 CSS (Vanilla CSS) 實作漸層背景與現代化陰影效果。
    - 實作響應式佈局 (RWD)，支援手機與桌面端瀏覽。

### 4. 系統整合測試
- **驗證成果**：
    - 同時啟動前後端伺服器，成功透過前端介面進行課程搜尋與詳細查看。
    - **API 通訊**：前端成功代理請求至後端，且資料呈現正確無誤。

---
**目前狀態：開發階段第一期已完工，系統可供基本操作與測試。**
---
*此日誌由 Gemini CLI 自動生成。*
