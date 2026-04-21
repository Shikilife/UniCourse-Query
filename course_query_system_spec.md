# 📘 課程查詢系統規格書（System Specification）

## 1. 系統概要（System Overview）

本系統為一套「課程查詢系統」，提供訪客使用者查詢課程相關資訊。

系統特點：
- 無需登入，訪客即可使用
- 提供多條件課程查詢功能
- 支援課程詳細資訊瀏覽
- 採用響應式網頁設計（Responsive Design）
- 介面語言為中文

系統不包含：
- 選課 / 退課功能
- 名額即時變動
- 後台管理系統

## 2. 系統架構（System Architecture）

### 技術架構
- 前端：React
- 後端：Node.js（建議 Express）
- 資料庫：PostgreSQL

### 架構模式
- 前後端分離（Frontend / Backend Separation）
- RESTful API 設計

## 3. 功能需求（Functional Requirements）

### 3.1 課程查詢功能

使用者可透過以下條件查詢課程：

| 查詢條件 | 類型 | 說明 |
|----------|------|------|
| 課程名稱 | 模糊查詢 | 可輸入部分文字 |
| 授課老師 | 模糊查詢 | 可輸入部分名稱 |
| 課程代碼 | 精確查詢 | 完整匹配 |

#### 查詢規則
- 三個欄位皆可同時輸入
- 系統將依輸入條件進行 AND 篩選
- 未輸入的條件不納入篩選

### 3.2 查詢結果顯示

查詢結果列表顯示以下欄位：

- 課程代碼
- 課程名稱
- 授課老師
- 開課系所
- 學分數
- 必修 / 選修
- 上課時間（由 weekday + period 組合）
- 上課地點
- 名額
- 已選人數
- 是否停開（需明確標示）

### 3.3 課程詳細頁

點擊課程後顯示完整資訊：

- 課程代碼
- 課程名稱
- 授課老師
- 開課系所
- 年級
- 學分數
- 必修 / 選修
- 學期
- 上課時間（可多時段）
- 上課地點
- 名額
- 已選人數
- 是否停開
- 課程簡介

### 3.4 分頁功能

- 每頁顯示：10 筆資料
- 支援頁碼切換
- 預設排序：課程代碼（升冪）

### 3.5 停開課程顯示

- 停開課程仍可查詢
- 查詢結果需明確標示「停開」

### 3.6 錯誤與提示機制

- 查無資料：顯示「查無符合條件的課程」
- 系統錯誤：顯示錯誤訊息
- 查詢欄位可為空（顯示全部課程）

## 4. 非功能需求（Non-functional Requirements）

- 響應式設計（支援桌機與手機）
- 中文介面
- 查詢回應時間應在合理範圍（小於 2 秒）
- 系統需具基本錯誤處理能力

## 5. 使用者操作流程（User Flow）

### 查詢流程

1. 使用者進入首頁
2. 輸入查詢條件（可多條件）
3. 點擊「查詢」
4. 系統顯示結果列表
5. 使用者點擊某課程
6. 進入課程詳細頁

## 6. API 規格（API Specification）

### 6.1 查詢課程列表

#### Endpoint

```http
GET /courses
```

#### Query Parameters

| 參數 | 說明 |
|------|------|
| courseName | 課程名稱（模糊查詢） |
| teacher | 授課老師（模糊查詢） |
| courseCode | 課程代碼（精確查詢） |
| page | 頁碼 |
| pageSize | 每頁筆數（固定為 10） |

#### 範例

```http
GET /courses?courseName=資料庫&teacher=王&page=1&pageSize=10
```

### 6.2 查詢課程詳細資料

#### Endpoint

```http
GET /courses/:id
```

## 7. 資料庫設計（Database Design）

### 7.1 courses（課程主表）

| 欄位 | 型別 |
|------|------|
| id | PK |
| course_code | VARCHAR |
| course_name | VARCHAR |
| teacher_name | VARCHAR |
| department | VARCHAR |
| grade | INTEGER |
| credits | INTEGER |
| required_type | VARCHAR |
| quota | INTEGER |
| enrolled | INTEGER |
| semester | VARCHAR |
| is_closed | BOOLEAN |
| description | TEXT |

### 7.2 course_schedules（課程時段表）

| 欄位 | 型別 |
|------|------|
| id | PK |
| course_id | FK |
| weekday | INTEGER |
| period | VARCHAR |
| classroom | VARCHAR |

## 8. 頁面設計（UI Structure）

### 8.1 首頁（查詢頁）
- 查詢欄位（課程名稱 / 老師 / 課程代碼）
- 查詢按鈕

### 8.2 查詢結果頁
- 課程列表（表格形式）
- 分頁控制

### 8.3 課程詳細頁
- 顯示完整課程資訊
- 顯示多時段資訊

## 9. 系統限制（Scope Limitation）

本系統不包含：
- 使用者登入 / 註冊
- 選課 / 退課功能
- 名額即時更新
- 後台管理系統
