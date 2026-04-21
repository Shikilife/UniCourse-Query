import React from 'react';
import { X, Calendar, MapPin } from 'lucide-react';
import { Course } from '../types';
import '../styles/CourseDetailModal.css';

interface Props {
  course: Course;
  onClose: () => void;
}

const CourseDetailModal: React.FC<Props> = ({ course, onClose }) => {
  const weekdayMap: { [key: number]: string } = {
    1: '週一', 2: '週二', 3: '週三', 4: '週四', 5: '週五', 6: '週六', 7: '週日'
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="modal-header">
          <span className="course-code">{course.course_code}</span>
          <h2>{course.course_name}</h2>
          <p className="teacher">授課老師：{course.teacher_name}</p>
        </div>

        <div className="modal-body">
          <section className="description">
            <h3>課程簡介</h3>
            <p>{course.description || '暫無簡介'}</p>
          </section>

          <section className="schedules">
            <h3>上課時段與地點</h3>
            {course.schedules && course.schedules.length > 0 ? (
              <div className="schedule-grid">
                {course.schedules.map((s, idx) => (
                  <div key={idx} className="schedule-item">
                    <div className="item-icon"><Calendar size={18} /></div>
                    <div className="item-text">
                      <span className="label">時間</span>
                      <span className="value">{weekdayMap[s.weekday]} 第 {s.period} 節</span>
                    </div>
                    <div className="item-icon"><MapPin size={18} /></div>
                    <div className="item-text">
                      <span className="label">地點</span>
                      <span className="value">{s.classroom}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-data">暫無排課資訊</p>
            )}
          </section>

          <div className="modal-footer-info">
            <div className="info-badge">{course.department}</div>
            <div className="info-badge">{course.credits} 學分</div>
            <div className="info-badge">{course.required_type}</div>
            <div className="info-badge">{course.semester}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailModal;