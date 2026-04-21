import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/db';
import courseRouter from './routes/courses';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// 測試資料庫連線
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('資料庫連線失敗:', err);
  } else {
    console.log('資料庫連線成功，伺服器時間:', res.rows[0].now);
  }
});

app.use('/api/courses', courseRouter);

app.get('/', (req, res) => {
  res.send('課程查詢系統 API 伺服器已啟動');
});

app.listen(port, () => {
  console.log(`伺服器正在 http://localhost:${port} 執行`);
});