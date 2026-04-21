import React from 'react';
import { Search, Filter } from 'lucide-react';
import { SearchFilters } from '../types';
import '../styles/SearchFilterBar.css';

interface Props {
  filters: SearchFilters;
  onFilterChange: (newFilters: SearchFilters) => void;
}

const SearchFilterBar: React.FC<Props> = ({ filters, onFilterChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  const departments = ['資訊工程系', '電機工程系', '外語中心', '通識教育'];

  return (
    <section className="search-filter-bar">
      <div className="search-input-wrapper">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          name="keyword"
          placeholder="搜尋課程名稱、老師..."
          value={filters.keyword}
          onChange={handleChange}
        />
      </div>

      <div className="filters-wrapper">
        <div className="filter-item">
          <Filter size={16} />
          <select name="department" value={filters.department} onChange={handleChange}>
            <option value="">所有系所</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <select name="grade" value={filters.grade} onChange={handleChange}>
            <option value="">所有年級</option>
            {[1, 2, 3, 4].map(g => (
              <option key={g} value={g}>{g} 年級</option>
            ))}
            <option value="0">不分年級</option>
          </select>
        </div>

        <div className="filter-item">
          <select name="required_type" value={filters.required_type} onChange={handleChange}>
            <option value="">必/選修</option>
            <option value="必修">必修</option>
            <option value="選修">選修</option>
          </select>
        </div>
      </div>
    </section>
  );
};

export default SearchFilterBar;