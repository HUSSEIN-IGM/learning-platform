import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  BookOpen, 
  Trophy, 
  User, 
  LogOut, 
  Settings, 
  Menu, 
  X,
  Home,
  FileText,
  Award,
  Sparkles,
  Library
} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
    navigate('/');
  };

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  const closeMenus = () => {
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenus}>
          <Sparkles className="brand-icon" />
          <span>LearnPlatform</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          <Link 
            to="/" 
            className={`nav-link ${isActiveLink('/') ? 'active' : ''}`}
          >
            <Home size={18} />
            <span>Home</span>
          </Link>
          
          <Link 
            to="/learning-paths" 
            className={`nav-link ${isActiveLink('/learning-paths') ? 'active' : ''}`}
          >
            <BookOpen size={18} />
            <span>Learning Paths</span>
          </Link>

          {/* My Paths - Only for logged-in users */}
          {user && (
            <Link 
              to="/learning-paths/my-paths" 
              className={`nav-link ${isActiveLink('/learning-paths/my-paths') ? 'active' : ''}`}
            >
              <Library size={18} />
              <span>My Paths</span>
            </Link>
          )}
          
          <Link 
            to="/resources" 
            className={`nav-link ${isActiveLink('/resources') ? 'active' : ''}`}
          >
            <FileText size={18} />
            <span>Resources</span>
          </Link>
          
          <Link 
            to="/leaderboard" 
            className={`nav-link ${isActiveLink('/leaderboard') ? 'active' : ''}`}
          >
            <Trophy size={18} />
            <span>Leaderboard</span>
          </Link>

          {user ? (
            <div className="nav-user-menu">
              <div 
                className="user-info"
                onClick={toggleUserDropdown}
              >
                <img 
                  src={user.avatar_url || '/default-avatar.png'} 
                  alt={user.username}
                  className="user-avatar"
                />
                <span className="user-name">{user.username}</span>
                <Award size={16} className="user-points" />
                <span className="points">{user.points || 0}</span>
              </div>
              {isUserDropdownOpen && (
                <div className="user-dropdown">
                  <Link to="/profile" className="dropdown-item" onClick={closeMenus}>
                    <User size={16} />
                    <span>Profile</span>
                  </Link>
                  <Link to="/learning-paths/my-paths" className="dropdown-item" onClick={closeMenus}>
                    <Library size={16} />
                    <span>My Paths</span>
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="dropdown-item" onClick={closeMenus}>
                      <Settings size={16} />
                      <span>Admin</span>
                    </Link>
                  )}
                  <button onClick={handleLogout} className="dropdown-item logout-btn">
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-auth-links">
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link register-btn">Get Started</Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            <Link 
              to="/" 
              className={`mobile-nav-link ${isActiveLink('/') ? 'active' : ''}`}
              onClick={closeMenus}
            >
              <Home size={18} />
              <span>Home</span>
            </Link>
            
            <Link 
              to="/learning-paths" 
              className={`mobile-nav-link ${isActiveLink('/learning-paths') ? 'active' : ''}`}
              onClick={closeMenus}
            >
              <BookOpen size={18} />
              <span>Learning Paths</span>
            </Link>

            {/* My Paths - Only for logged-in users in mobile */}
            {user && (
              <Link 
                to="/learning-paths/my-paths" 
                className={`mobile-nav-link ${isActiveLink('/learning-paths/my-paths') ? 'active' : ''}`}
                onClick={closeMenus}
              >
                <Library size={18} />
                <span>My Paths</span>
              </Link>
            )}
            
            <Link 
              to="/resources" 
              className={`mobile-nav-link ${isActiveLink('/resources') ? 'active' : ''}`}
              onClick={closeMenus}
            >
              <FileText size={18} />
              <span>Resources</span>
            </Link>
            
            <Link 
              to="/leaderboard" 
              className={`mobile-nav-link ${isActiveLink('/leaderboard') ? 'active' : ''}`}
              onClick={closeMenus}
            >
              <Trophy size={18} />
              <span>Leaderboard</span>
            </Link>

            {user ? (
              <>
                <div className="mobile-user-info">
                  <img 
                    src={user.avatar_url || '/default-avatar.png'} 
                    alt={user.username}
                    className="user-avatar"
                  />
                  <div>
                    <div className="user-name">{user.username}</div>
                    <div className="user-points-mobile">
                      <Award size={14} />
                      {user.points || 0} points
                    </div>
                  </div>
                </div>
                
                <Link 
                  to="/profile" 
                  className="mobile-nav-link"
                  onClick={closeMenus}
                >
                  <User size={18} />
                  <span>Profile</span>
                </Link>
                
                <Link 
                  to="/learning-paths/my-paths" 
                  className="mobile-nav-link"
                  onClick={closeMenus}
                >
                  <Library size={18} />
                  <span>My Paths</span>
                </Link>
                
                {user.role === 'admin' && (
                  <Link 
                    to="/admin" 
                    className="mobile-nav-link"
                    onClick={closeMenus}
                  >
                    <Settings size={18} />
                    <span>Admin</span>
                  </Link>
                )}
                <button 
                  onClick={handleLogout}
                  className="mobile-nav-link logout-btn"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="mobile-nav-link"
                  onClick={closeMenus}
                >
                  <span>Login</span>
                </Link>
                <Link 
                  to="/register" 
                  className="mobile-nav-link register-btn"
                  onClick={closeMenus}
                >
                  <span>Get Started</span>
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;