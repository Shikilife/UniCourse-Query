# 🎓 課程查詢系統 (Course Query System)

一個現代化、響應式的課程查詢系統，旨在為學生與訪客提供流暢的課程資訊檢索體驗。

## 🚀 專案簡介
本系統採前後端分離架構，提供多維度的課程搜尋與篩選功能。使用者無需登入即可查詢課程詳細資訊、授課老師、上課時間及教室位置。

### 主要功能
- **多條件搜尋**：支援課程名稱、老師姓名、課程代碼的組合查詢。
- **動態篩選**：即時過濾系所、年級、必選修等課程狀態。
- **詳細資訊**：美觀的彈窗設計，展示完整的課程簡介與排課時段。
- **響應式設計**：完美的跨裝置體驗，支援手機與桌機瀏覽。

## 🛠 技術棧 (Tech Stack)

### 前端 (Frontend)
- **Framework**: React 18 (TypeScript)
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (現代化漸層與磨砂玻璃效果)
- **State Management**: React Hooks

### 後端 (Backend)
- **Runtime**: Node.js
- **Framework**: Express (TypeScript)
- **Database**: PostgreSQL
- **Query Builder**: Node-postgres (pg)

### 基礎設施 (Infrastructure)
- **Containerization**: Docker & Docker Compose
- **Version Control**: Git

## 📦 安裝與環境設定

### 前置需求
- [Node.js](https://nodejs.org/) (v18+)
- [Docker](https://www.docker.com/) & Docker Compose
- [PostgreSQL](https://www.postgresql.org/)

### 1. 複製專案
```bash
git clone <your-repo-url>
cd co
```

### 2. 資料庫設定
建立名為 `course_db` 的 PostgreSQL 資料庫，並執行以下腳本：
```bash
psql -d course_db -f database/schema.sql
psql -d course_db -f database/seed.sql
```

### 3. 後端設定
```bash
cd backend
npm install
cp .env.example .env # 請根據您的環境修改 .env 內容
npm run dev
```

### 4. 前端設定
```bash
cd ../frontend
npm install
npm run dev
```

## 🐳 Docker 快速啟動
本專案支援使用 Docker Compose 一鍵啟動所有服務：
```bash
docker-compose up --build
```
- 前端：`http://localhost:5173`
- 後端：`http://localhost:3000`

## 📂 專案結構
```text
├── backend/          # Express API 伺服器
├── frontend/         # React 前端應用
├── database/         # SQL Schema 與測試資料
├── docker-compose.yml
└── README.md
```

## 📄 授權
本專案採用 MIT 授權。
