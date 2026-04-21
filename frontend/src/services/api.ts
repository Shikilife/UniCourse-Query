import { Course, SearchFilters } from '../types';

const API_BASE_URL = '/api/courses';

export const fetchCourses = async (filters: SearchFilters): Promise<Course[]> => {
  const queryParams = new URLSearchParams();
  if (filters.keyword) queryParams.append('keyword', filters.keyword);
  if (filters.department) queryParams.append('department', filters.department);
  if (filters.grade) queryParams.append('grade', filters.grade);
  if (filters.required_type) queryParams.append('required_type', filters.required_type);

  const response = await fetch(`${API_BASE_URL}?${queryParams.toString()}`);
  if (!response.ok) {
    throw new Error('無法取得課程資料');
  }
  return response.json();
};

export const fetchCourseById = async (id: number): Promise<Course> => {
  const response = await fetch(`${API_BASE_URL}/${id}`);
  if (!response.ok) {
    throw new Error('無法取得課程詳情');
  }
  return response.json();
};