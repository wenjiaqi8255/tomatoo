import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="container mx-auto px-4">
          <div className="navbar-content">
            <div className="navbar-brand">
              <div className="brand-icon">
                <span className="brand-emoji">🍅</span>
              </div>
              <span className="brand-text">番茄钟</span>
            </div>
            
            <div className="navbar-nav">
              <Link 
                to="/" 
                className={`nav-link ${isActive('/') ? 'active' : ''}`}
              >
                首页
              </Link>
              <Link 
                to="/stats" 
                className={`nav-link ${isActive('/stats') ? 'active' : ''}`}
              >
                统计
              </Link>
              <Link 
                to="/settings" 
                className={`nav-link ${isActive('/settings') ? 'active' : ''}`}
              >
                设置
              </Link>
              <Link 
                to="/about" 
                className={`nav-link ${isActive('/about') ? 'active' : ''}`}
              >
                关于
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {children}
      </main>

      <footer className="footer">
        <div className="container mx-auto px-4">
          <p className="footer-text">
            © 2025 番茄钟协作工具. 专注让每一天都更有价值
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;