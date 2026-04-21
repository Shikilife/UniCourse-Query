import { Router } from 'express';
import pool from '../config/db';

const router = Router();

// 取得課程列表（支援搜尋與篩選）
router.get('/', async (req, res) => {
  try {
    const { keyword, department, grade, required_type } = req.query;

    let queryText = 'SELECT * FROM courses WHERE 1=1';
    const queryParams: any[] = [];
    let paramCount = 1;

    // 關鍵字搜尋（課程名稱或授課老師）
    if (keyword) {
      queryText += ` AND (course_name ILIKE $${paramCount} OR teacher_name ILIKE $${paramCount})`;
      queryParams.push(`%${keyword}%`);
      paramCount++;
    }

    // 系所篩選
    if (department) {
      queryText += ` AND department = $${paramCount}`;
      queryParams.push(department);
      paramCount++;
    }

    // 年級篩選
    if (grade) {
      const gradeNum = parseInt(grade as string);
      if (isNaN(gradeNum)) {
        return res.status(400).json({ error: '年級必須為數字' });
      }
      queryText += ` AND grade = $${paramCount}`;
      queryParams.push(gradeNum);
      paramCount++;
    }

    // 必選修篩選
    if (required_type) {
      queryText += ` AND required_type = $${paramCount}`;
      queryParams.push(required_type);
      paramCount++;
    }

    queryText += ' ORDER BY id ASC';

    const result = await pool.query(queryText, queryParams);
    res.json(result.rows);
  } catch (err) {
    console.error('搜尋課程失敗:', err);
    res.status(500).json({ error: '伺服器內部錯誤' });
  }
});

// 取得單一課程詳細資訊（含時段）
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // 取得課程基本資訊
    const courseResult = await pool.query('SELECT * FROM courses WHERE id = $1', [id]);
    
    if (courseResult.rows.length === 0) {
      return res.status(404).json({ error: '找不到該課程' });
    }

    // 取得課程時段
    const scheduleResult = await pool.query(
      'SELECT weekday, period, classroom FROM course_schedules WHERE course_id = $1 ORDER BY weekday, period',
      [id]
    );

    const courseData = {
      ...courseResult.rows[0],
      schedules: scheduleResult.rows
    };

    res.json(courseData);
  } catch (err) {
    console.error('取得課程詳情失敗:', err);
    res.status(500).json({ error: '伺服器內部錯誤' });
  }
});

export default router;