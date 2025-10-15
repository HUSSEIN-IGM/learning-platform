import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { learningPathsService } from '../services/learningPaths';
import { gamificationService } from '../services/gamification';
import LearningPathCard from '../components/learning/LearningPathCard';
import LeaderboardTable from '../components/gamification/LeaderboardTable';
import { 
  BookOpen, 
  Trophy, 
  Users, 
  TrendingUp, 
  Star,
  ArrowRight
} from 'lucide-react';

const Home = () => {
  const { user } = useAuth();
  const [featuredPaths, setFeaturedPaths] = useState([]);
  const [popularPaths, setPopularPaths] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [stats, setStats] = useState({
    total_paths: 0,
    total_users: 0,
    total_resources: 0,
    total_achievements: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          featuredResponse, 
          popularResponse, 
          leaderboardResponse,
          statsResponse
        ] = await Promise.all([
          learningPathsService.getLearningPaths({ featured: true, per_page: 3 }),
          learningPathsService.getLearningPaths({ per_page: 6 }),
          gamificationService.getLeaderboard({ per_page: 5 }),
          gamificationService.getPlatformStats()
        ]);
        
        setFeaturedPaths(featuredResponse.learning_paths || []);
        setPopularPaths(popularResponse.learning_paths || []);
        setLeaderboard(leaderboardResponse.leaderboard || []);
        setStats(statsResponse);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="home-loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Learn, Share, and Grow Together
              </h1>
              <p className="hero-description">
                Join our community-driven learning platform where knowledge meets gamification. 
                Access curated learning paths, share resources, earn achievements, and compete 
                with fellow learners.
              </p>
              <div className="hero-actions">
                {user ? (
                  <Link to="/learning-paths" className="btn btn-primary btn-large">
                    Continue Learning <ArrowRight size={20} />
                  </Link>
                ) : (
                  <>
                    <Link to="/register" className="btn btn-primary btn-large">
                      Get Started
                    </Link>
                    <Link to="/learning-paths" className="btn btn-outline btn-large">
                      Browse Paths
                    </Link>
                  </>
                )}
              </div>
            </div>
            <div className="hero-image">
              <div className="floating-cards">
                <div className="floating-card card-1">
                  <Trophy className="card-icon" />
                  <span>Earn Achievements</span>
                </div>
                <div className="floating-card card-2">
                  <Users className="card-icon" />
                  <span>Join Community</span>
                </div>
                <div className="floating-card card-3">
                  <TrendingUp className="card-icon" />
                  <span>Track Progress</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <BookOpen className="stat-icon" />
              <div className="stat-content">
                <span className="stat-number">{stats.total_paths}</span>
                <span className="stat-label">Learning Paths</span>
              </div>
            </div>
            <div className="stat-card">
              <Users className="stat-icon" />
              <div className="stat-content">
                <span className="stat-number">{stats.total_users}</span>
                <span className="stat-label">Active Learners</span>
              </div>
            </div>
            <div className="stat-card">
              <Trophy className="stat-icon" />
              <div className="stat-content">
                <span className="stat-number">{stats.total_resources}</span>
                <span className="stat-label">Resources Shared</span>
              </div>
            </div>
            <div className="stat-card">
              <Star className="stat-icon" />
              <div className="stat-content">
                <span className="stat-number">{stats.total_achievements}</span>
                <span className="stat-label">Achievements Earned</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Learning Paths */}
      {featuredPaths.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <div className="section-header">
              <h2>Featured Learning Paths</h2>
              <Link to="/learning-paths" className="section-link">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div className="featured-grid">
              {featuredPaths.map(path => (
                <LearningPathCard key={path.id} path={path} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Popular Learning Paths */}
      {popularPaths.length > 0 && (
        <section className="popular-section">
          <div className="container">
            <div className="section-header">
              <h2>Popular Learning Paths</h2>
              <Link to="/learning-paths" className="section-link">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div className="popular-grid">
              {popularPaths.map(path => (
                <LearningPathCard key={path.id} path={path} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Leaderboard Preview */}
      {leaderboard.length > 0 && (
        <section className="leaderboard-section">
          <div className="container">
            <div className="section-header">
              <h2>Top Learners</h2>
              <Link to="/leaderboard" className="section-link">
                View Full Leaderboard <ArrowRight size={16} />
              </Link>
            </div>
            <div className="leaderboard-preview">
              <LeaderboardTable users={leaderboard} compact />
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      {!user && (
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Start Your Learning Journey?</h2>
              <p>Join thousands of learners and start earning achievements today.</p>
              <Link to="/register" className="btn btn-primary btn-large">
                Create Free Account
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;