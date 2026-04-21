import React from 'react';
import { BookOpen } from 'lucide-react';
import '../styles/Header.css';

const Header: React.FC = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <BookOpen className="logo-icon" size={32} />
        <h1>課程查詢系統</h1>
      </div>
      <p className="header-subtitle">快速搜尋、篩選，輕鬆找到理想課程</p>
    </header>
  );
};

export default Header;