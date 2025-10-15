import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { resourcesService } from '../../services/resources';
import { Search, Filter, Plus, FileText, Video, Book, Podcast } from 'lucide-react';

const Resources = () => {
  const { user } = useAuth();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    type: ''
  });

  useEffect(() => {
    fetchResources();
  }, [filters]);

  const fetchResources = async () => {
    try {
      const response = await resourcesService.getResources(filters);
      setResources(response.resources || []);
    } catch (error) {
      console.error('Error fetching resources:', error);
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

  const getResourceIcon = (type) => {
    switch (type) {
      case 'video': return <Video size={20} />;
      case 'article': return <FileText size={20} />;
      case 'tutorial': return <Book size={20} />;
      case 'podcast': return <Podcast size={20} />;
      default: return <FileText size={20} />;
    }
  };

  const filteredResources = resources.filter(resource =>
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <h1>Learning Resources</h1>
          <p>Discover and share valuable learning materials</p>
        </div>
        {user && (user.role === 'contributor' || user.role === 'admin') && (
          <Link to="/resources/create" className="btn btn-primary">
            <Plus size={18} />
            Share Resource
          </Link>
        )}
      </div>

      {/* Search and Filters */}
      <div className="filters-section">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <Filter size={16} />
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="filter-select"
            >
              <option value="">All Types</option>
              <option value="video">Video</option>
              <option value="article">Article</option>
              <option value="tutorial">Tutorial</option>
              <option value="podcast">Podcast</option>
              <option value="document">Document</option>
            </select>
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="resources-grid">
        {filteredResources.length > 0 ? (
          filteredResources.map(resource => (
            <div key={resource.id} className="resource-card card">
              <div className="resource-header">
                <div className="resource-type">
                  {getResourceIcon(resource.resource_type)}
                  <span className="type-label">{resource.resource_type}</span>
                </div>
                <div className="resource-rating">
                  ⭐ {resource.average_rating || 'No ratings'}
                </div>
              </div>
              
              <h3 className="resource-title">{resource.title}</h3>
              <p className="resource-description">
                {resource.description?.substring(0, 150)}...
              </p>
              
              <div className="resource-footer">
                <div className="resource-meta">
                  <span className="contributor">By {resource.contributor_username}</span>
                  <span className="date">
                    {new Date(resource.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="resource-actions">
                  <a 
                    href={resource.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    View Resource
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <h3>No resources found</h3>
            <p>Try adjusting your search or filters, or check back later for new resources.</p>
            {user && (user.role === 'contributor' || user.role === 'admin') && (
              <Link to="/resources/create" className="btn btn-primary">
                Share the First Resource
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Resources;