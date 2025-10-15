import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { learningPathsService } from '../../services/learningPaths';
import { BookOpen, Users, Clock, Star, ArrowRight, UserCheck, UserPlus } from 'lucide-react';

const LearningPathCard = ({ path }) => {
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(path.is_enrolled || false);
  const [enrollmentCount, setEnrollmentCount] = useState(path.enrollments_count || 0);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return '#10b981';
      case 'intermediate': return '#f59e0b';
      case 'advanced': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'web-development': '#6366f1',
      'data-science': '#06d6a0',
      'mobile-development': '#f59e0b',
      'devops': '#ef4444',
      'design': '#ec4899',
      'programming': '#3b82f6'
    };
    return colors[category] || '#6b7280';
  };

  const handleEnroll = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isEnrolled || isEnrolling) return;
    
    setIsEnrolling(true);
    try {
      await learningPathsService.enrollInPath(path.id);
      setIsEnrolled(true);
      setEnrollmentCount(prev => prev + 1);
      // You can show a success toast here
    } catch (error) {
      console.error('Error enrolling in path:', error);
      // You can show an error toast here
    } finally {
      setIsEnrolling(false);
    }
  };

  return (
    <div className="learning-path-card card">
      <div className="path-header">
        <div className="path-category">
          <span 
            className="category-badge"
            style={{ 
              background: `rgba(${parseInt(getCategoryColor(path.category).slice(1, 3), 16)}, ${parseInt(getCategoryColor(path.category).slice(3, 5), 16)}, ${parseInt(getCategoryColor(path.category).slice(5, 7), 16)}, 0.2)`,
              color: getCategoryColor(path.category),
              border: `1px solid ${getCategoryColor(path.category)}`
            }}
          >
            {path.category.replace('-', ' ')}
          </span>
        </div>
        <div 
          className="difficulty-badge"
          style={{ 
            backgroundColor: getDifficultyColor(path.difficulty),
            color: 'white'
          }}
        >
          {path.difficulty}
        </div>
      </div>
      
      <h3 className="path-title">{path.title}</h3>
      <p className="path-description">
        {path.description?.substring(0, 120)}...
      </p>
      
      <div className="path-stats">
        <div className="stat">
          <BookOpen size={16} />
          <span>{path.modules_count || 0} modules</span>
        </div>
        <div className="stat">
          <Users size={16} />
          <span>{enrollmentCount} learners</span>
        </div>
        {path.estimated_duration && (
          <div className="stat">
            <Clock size={16} />
            <span>{Math.ceil(path.estimated_duration / 60)}h</span>
          </div>
        )}
        {path.is_featured && (
          <div className="stat">
            <Star size={16} className="featured-star" />
            <span>Featured</span>
          </div>
        )}
      </div>
      
      <div className="path-footer">
        <div className="creator-info">
          <div className="creator-avatar">
            {path.creator_username?.charAt(0).toUpperCase()}
          </div>
          <div className="creator-details">
            <div className="creator">By {path.creator_username}</div>
            <div className="created-date">
              {new Date(path.created_at).toLocaleDateString()}
            </div>
          </div>
        </div>
        <div className="path-actions">
          {isEnrolled ? (
            <Link to={`/learning-paths/${path.id}`} className="btn btn-success">
              <UserCheck size={16} />
              Continue
            </Link>
          ) : (
            <button 
              className={`btn btn-primary ${isEnrolling ? 'loading' : ''}`}
              onClick={handleEnroll}
              disabled={isEnrolling}
            >
              {isEnrolling ? (
                <>
                  <div className="loading-spinner mini"></div>
                  Enrolling...
                </>
              ) : (
                <>
                  <UserPlus size={16} />
                  Enroll Now
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LearningPathCard;