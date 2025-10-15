import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <BookOpen className="brand-icon" />
              <span>LearnPlatform</span>
            </Link>
            <p className="footer-description">
              A community-driven learning platform with gamification elements 
              to make learning interactive, enjoyable, and rewarding.
            </p>
          </div>
          
          <div className="footer-links">
            <div className="footer-section">
              <h4>Platform</h4>
              <Link to="/learning-paths">Learning Paths</Link>
              <Link to="/resources">Resources</Link>
              <Link to="/leaderboard">Leaderboard</Link>
              <Link to="/challenges">Challenges</Link>
            </div>
            
            <div className="footer-section">
              <h4>Support</h4>
              <Link to="/help">Help Center</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/community">Community</Link>
            </div>
            
            <div className="footer-section">
              <h4>Legal</h4>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/cookies">Cookie Policy</Link>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>
            Made with <Heart size={14} className="heart-icon" /> by the LearnPlatform Team
          </p>
          <p>&copy; 2024 LearnPlatform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;