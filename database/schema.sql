-- 📘 課程查詢系統：資料庫建表 SQL (PostgreSQL)

-- 1. 建立課程主表 (Courses)
CREATE TABLE IF NOT EXISTS courses (
    id SERIAL PRIMARY KEY,
    course_code VARCHAR(50) NOT NULL UNIQUE,      -- 課程代碼 (精確查詢)
    course_name VARCHAR(255) NOT NULL,            -- 課程名稱 (模糊查詢)
    teacher_name VARCHAR(100) NOT NULL,           -- 授課老師 (模糊查詢)
    department VARCHAR(100),                      -- 開課系所
    grade INTEGER,                                -- 年級
    credits INTEGER DEFAULT 0,                    -- 學分數
    required_type VARCHAR(20),                    -- 必修 / 選修
    quota INTEGER DEFAULT 0,                      -- 名額
    enrolled INTEGER DEFAULT 0,                   -- 已選人數
    semester VARCHAR(20),                         -- 學期 (例如: 112-2)
    is_closed BOOLEAN DEFAULT FALSE,              -- 是否停開
    description TEXT,                             -- 課程簡介
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. 建立課程時段表 (Course Schedules)
CREATE TABLE IF NOT EXISTS course_schedules (
    id SERIAL PRIMARY KEY,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    weekday INTEGER CHECK (weekday BETWEEN 1 AND 7), -- 1 (一) 到 7 (日)
    period VARCHAR(20),                             -- 節次 (如: 01, 02, AB)
    classroom VARCHAR(100)                          -- 上課地點
);

-- 3. 建立搜尋效能索引
CREATE INDEX idx_course_code ON courses(course_code);
CREATE INDEX idx_course_name ON courses(course_name);
CREATE INDEX idx_teacher_name ON courses(teacher_name);
CREATE INDEX idx_is_closed ON courses(is_closed);
