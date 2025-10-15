import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { learningPathsService } from '../../services/learningPaths';
import LearningPathCard from '../../components/learning/LearningPathCard';
import { BookOpen, TrendingUp, Target, Clock } from 'lucide-react';

const MyLearningPaths = () => {
  const { user } = useAuth();
  const [enrolledPaths, setEnrolledPaths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEnrolled: 0,
    inProgress: 0,
    completed: 0,
    totalProgress: 0
  });

  useEffect(() => {
    fetchEnrolledPaths();
  }, []);

  const fetchEnrolledPaths = async () => {
    try {
      const response = await learningPathsService.getUserEnrolledPaths();
      setEnrolledPaths(response.enrolled_paths || []);
      
      // Calculate stats
      const totalEnrolled = response.enrolled_paths?.length || 0;
      const inProgress = response.enrolled_paths?.filter(path => path.progress > 0 && path.progress < 100).length || 0;
      const completed = response.enrolled_paths?.filter(path => path.progress === 100).length || 0;
      const totalProgress = response.enrolled_paths?.reduce((sum, path) => sum + (path.progress || 0), 0) / totalEnrolled || 0;

      setStats({
        totalEnrolled,
        inProgress,
        completed,
        totalProgress: Math.round(totalProgress)
      });
    } catch (error) {
      console.error('Error fetching enrolled paths:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <div className="header-content">
          <h1>My Learning Paths</h1>
          <p>Track your progress and continue your learning journey</p>
        </div>
        <Link to="/learning-paths" className="btn btn-outline">
          <BookOpen size={18} />
          Browse All Paths
        </Link>
      </div>

      {/* Progress Stats */}
      <div className="progress-stats-grid">
        <div className="progress-stat-card card">
          <div className="stat-icon">
            <BookOpen size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalEnrolled}</div>
            <div className="stat-label">Total Enrolled</div>
          </div>
        </div>
        
        <div className="progress-stat-card card">
          <div className="stat-icon">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.inProgress}</div>
            <div className="stat-label">In Progress</div>
          </div>
        </div>
        
        <div className="progress-stat-card card">
          <div className="stat-icon">
            <Target size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.completed}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>
        
        <div className="progress-stat-card card">
          <div className="stat-icon">
            <Clock size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalProgress}%</div>
            <div className="stat-label">Avg Progress</div>
          </div>
        </div>
      </div>

      {/* Enrolled Paths */}
      <div className="enrolled-paths-section">
        <h2 className="section-title">Your Learning Journey</h2>
        {enrolledPaths.length > 0 ? (
          <div className="learning-paths-grid">
            {enrolledPaths.map(path => (
              <LearningPathCard key={path.id} path={path} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <BookOpen size={64} />
            <h3>No enrolled paths yet</h3>
            <p>Start your learning journey by enrolling in a learning path.</p>
            <Link to="/learning-paths" className="btn btn-primary">
              <BookOpen size={18} />
              Browse Learning Paths
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyLearningPaths;