import React from 'react';
import { User, Book, Users, Tag } from 'lucide-react';
import { Course } from '../types';
import '../styles/CourseCard.css';

interface Props {
  course: Course;
  onClick: (id: number) => void;
}

const CourseCard: React.FC<Props> = ({ course, onClick }) => {
  const isFull = course.enrolled >= course.quota;

  return (
    <div className={`course-card ${course.is_closed ? 'closed' : ''}`} onClick={() => onClick(course.id)}>
      <div className="card-header">
        <span className="course-code">{course.course_code}</span>
        <span className={`badge ${course.required_type === '必修' ? 'required' : 'elective'}`}>
          {course.required_type}
        </span>
      </div>
      
      <h3 className="course-name">{course.course_name}</h3>
      
      <div className="card-info">
        <div className="info-item">
          <User size={16} />
          <span>{course.teacher_name}</span>
        </div>
        <div className="info-item">
          <Book size={16} />
          <span>{course.department} · {course.grade > 0 ? `${course.grade}年級` : '不分年級'}</span>
        </div>
        <div className="info-item">
          <Tag size={16} />
          <span>{course.credits} 學分</span>
        </div>
        <div className="info-item">
          <Users size={16} />
          <span className={isFull ? 'full' : ''}>
            {course.enrolled} / {course.quota} 人
          </span>
        </div>
      </div>

      {course.is_closed && <div className="closed-overlay">已停開</div>}
    </div>
  );
};

export default CourseCard;