import { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchFilterBar from './components/SearchFilterBar';
import CourseCard from './components/CourseCard';
import CourseDetailModal from './components/CourseDetailModal';
import { Course, SearchFilters } from './types';
import { fetchCourses, fetchCourseById } from './services/api';
import './App.css';

function App() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filters, setFilters] = useState<SearchFilters>({
    keyword: '',
    department: '',
    grade: '',
    required_type: '',
  });
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCourses = async () => {
      setLoading(true);
      try {
        const data = await fetchCourses(filters);
        setCourses(data);
        setError(null);
      } catch (err) {
        setError('無法載入課程資料，請稍後再試。');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(loadCourses, 300); // 加上 debounce
    return () => clearTimeout(timer);
  }, [filters]);

  const handleCourseClick = async (id: number) => {
    try {
      const data = await fetchCourseById(id);
      setSelectedCourse(data);
    } catch (err) {
      alert('無法取得課程詳情');
    }
  };

  return (
    <div className="container">
      <Header />
      
      <main>
        <SearchFilterBar filters={filters} onFilterChange={setFilters} />

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading-state">載入中...</div>
        ) : (
          <div className="course-grid">
            {courses.length > 0 ? (
              courses.map(course => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onClick={handleCourseClick} 
                />
              ))
            ) : (
              <div className="no-results">找不到符合條件的課程</div>
            )}
          </div>
        )}
      </main>

      {selectedCourse && (
        <CourseDetailModal 
          course={selectedCourse} 
          onClose={() => setSelectedCourse(null)} 
        />
      )}
    </div>
  );
}

export default App;