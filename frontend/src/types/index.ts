export interface CourseSchedule {
  id?: number;
  course_id?: number;
  weekday: number;
  period: string;
  classroom: string;
}

export interface Course {
  id: number;
  course_code: string;
  course_name: string;
  teacher_name: string;
  department: string;
  grade: number;
  credits: number;
  required_type: string;
  quota: number;
  enrolled: number;
  semester: string;
  is_closed: boolean;
  description: string;
  created_at: string;
  schedules?: CourseSchedule[];
}

export interface SearchFilters {
  keyword: string;
  department: string;
  grade: string;
  required_type: string;
}