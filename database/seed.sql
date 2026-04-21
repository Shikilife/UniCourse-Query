-- 📘 課程查詢系統：測試名單 (Seed Data)

-- 1. 清空舊資料
TRUNCATE TABLE course_schedules RESTART IDENTITY CASCADE;
TRUNCATE TABLE courses RESTART IDENTITY CASCADE;

-- 2. 插入課程資料
INSERT INTO courses (course_code, course_name, teacher_name, department, grade, credits, required_type, quota, enrolled, semester, is_closed, description) VALUES
('CS101', '電腦科學導論', '王小明', '資訊工程系', 1, 3, '必修', 60, 45, '112-2', FALSE, '介紹電腦科學的基本概念，包含硬體、軟體與演算法。'),
('CS202', '資料庫系統', '李大華', '資訊工程系', 2, 3, '必修', 50, 50, '112-2', FALSE, '學習 SQL 與資料庫設計實務。'),
('CS203', '演算法設計', '王小明', '資訊工程系', 2, 3, '必修', 40, 38, '112-2', FALSE, '演算法分析與常用的演算法設計模式。'),
('EE105', '電路學', '張志強', '電機工程系', 1, 3, '必修', 80, 75, '112-2', FALSE, '基礎電路理論與分析方法。'),
('EE301', '數位訊號處理', '陳美惠', '電機工程系', 3, 3, '選修', 30, 15, '112-2', TRUE, '此課程因故停開。'),
('GE101', '初級日文(一)', '佐藤健', '外語中心', 0, 2, '選修', 25, 25, '112-2', FALSE, '從五十音開始學習日文基礎。'),
('GE102', '基礎心理學', '王小玲', '通識教育', 0, 2, '選修', 100, 12, '112-2', FALSE, '探討人類行為與心理運作的科學。');

-- 3. 插入課程時段 (處理多時段案例)
-- CS101: 週一 01,02,03 教室 A101
INSERT INTO course_schedules (course_id, weekday, period, classroom) VALUES (1, 1, '01', 'A101'), (1, 1, '02', 'A101'), (1, 1, '03', 'A101');
-- CS202: 週二 05,06,07 教室 B202
INSERT INTO course_schedules (course_id, weekday, period, classroom) VALUES (2, 2, '05', 'B202'), (2, 2, '06', 'B202'), (2, 2, '07', 'B202');
-- CS203: 週三 01,02,03 教室 B203
INSERT INTO course_schedules (course_id, weekday, period, classroom) VALUES (3, 3, '01', 'B203'), (3, 3, '02', 'B203'), (3, 3, '03', 'B203');
-- EE105: 週四 05,06,07 教室 C105
INSERT INTO course_schedules (course_id, weekday, period, classroom) VALUES (4, 4, '05', 'C105'), (4, 4, '06', 'C105'), (4, 4, '07', 'C105');
-- EE301: 週五 01,02,03 教室 C301
INSERT INTO course_schedules (course_id, weekday, period, classroom) VALUES (5, 5, '01', 'C301'), (5, 5, '02', 'C301'), (5, 5, '03', 'C301');
-- GE101: 週一 06,07 教室 D401
INSERT INTO course_schedules (course_id, weekday, period, classroom) VALUES (6, 1, '06', 'D401'), (6, 1, '07', 'D401');
-- GE102: 週四 08,09 教室 D102
INSERT INTO course_schedules (course_id, weekday, period, classroom) VALUES (7, 4, '08', 'D102'), (7, 4, '09', 'D102');
