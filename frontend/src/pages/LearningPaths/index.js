import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { learningPathsService } from '../../services/learningPaths';
import LearningPathCard from '../../components/learning/LearningPathCard';
import { Search, Filter, Plus } from 'lucide-react';

const LearningPaths = () => {
  const { user } = useAuth();
  const [learningPaths, setLearningPaths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    difficulty: '',
    enrollment: ''
  });

  useEffect(() => {
    fetchLearningPaths();
  }, [filters]);

  const fetchLearningPaths = async () => {
    try {
      const response = await learningPathsService.getLearningPaths(filters);
      setLearningPaths(response.learning_paths || []);
    } catch (error) {
      console.error('Error fetching learning paths:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const filteredPaths = learningPaths.filter(path => {
    const matchesSearch = path.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      path.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      path.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesEnrollment = 
      !filters.enrollment || 
      (filters.enrollment === 'enrolled' && path.is_enrolled) ||
      (filters.enrollment === 'not-enrolled' && !path.is_enrolled);
    
    return matchesSearch && matchesEnrollment;
  });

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
          <h1>Learning Paths</h1>
          <p>Discover curated learning journeys to master new skills</p>
        </div>
        {user && (user.role === 'contributor' || user.role === 'admin') && (
          <Link to="/learning-paths/create" className="btn btn-primary">
            <Plus size={18} />
            Create Path
          </Link>
        )}
      </div>

      {/* Search and Filters */}
      <div className="filters-section">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search learning paths..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <Filter size={16} />
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="filter-select"
            >
              <option value="">All Categories</option>
              <option value="programming">Programming</option>
              <option value="web-development">Web Development</option>
              <option value="data-science">Data Science</option>
              <option value="mobile-development">Mobile Development</option>
              <option value="devops">DevOps</option>
              <option value="design">Design</option>
            </select>
          </div>

          <div className="filter-group">
            <select
              value={filters.difficulty}
              onChange={(e) => handleFilterChange('difficulty', e.target.value)}
              className="filter-select"
            >
              <option value="">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          {/* Enrollment Status Filter */}
          <div className="filter-group">
            <select
              value={filters.enrollment}
              onChange={(e) => handleFilterChange('enrollment', e.target.value)}
              className="filter-select"
            >
              <option value="">All Paths</option>
              <option value="enrolled">My Paths</option>
              <option value="not-enrolled">Not Enrolled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Learning Paths Grid */}
      <div className="learning-paths-grid">
        {filteredPaths.length > 0 ? (
          filteredPaths.map(path => (
            <LearningPathCard key={path.id} path={path} />
          ))
        ) : (
          <div className="empty-state">
            <h3>No learning paths found</h3>
            <p>Try adjusting your search or filters, or check back later for new paths.</p>
            {user && (user.role === 'contributor' || user.role === 'admin') && (
              <Link to="/learning-paths/create" className="btn btn-primary">
                Create the First Path
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LearningPaths;