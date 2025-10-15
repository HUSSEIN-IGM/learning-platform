import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { gamificationService } from '../../services/gamification';
import { Trophy, Award, Star, TrendingUp, Users } from 'lucide-react';

const Leaderboard = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [userStats, setUserStats] = useState(null);
  const [timeRange, setTimeRange] = useState('all-time');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
    fetchUserStats();
  }, [timeRange]);

  const fetchLeaderboard = async () => {
    try {
      const response = await gamificationService.getLeaderboard({
        time_range: timeRange
      });
      setLeaderboard(response.leaderboard || []);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
  };

  const fetchUserStats = async () => {
    try {
      const response = await gamificationService.getUserStats();
      setUserStats(response);
    } catch (error) {
      console.error('Error fetching user stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankBadge = (rank) => {
    if (rank === 1) return { emoji: '🥇', color: '#FFD700' };
    if (rank === 2) return { emoji: '🥈', color: '#C0C0C0' };
    if (rank === 3) return { emoji: '🥉', color: '#CD7F32' };
    return { emoji: `#${rank}`, color: '#6c757d' };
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
          <h1>Leaderboard</h1>
          <p>See how you rank among other learners</p>
        </div>
        
        {/* Time Range Filter */}
        <div className="time-filter">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="filter-select"
          >
            <option value="all-time">All Time</option>
            <option value="monthly">This Month</option>
            <option value="weekly">This Week</option>
          </select>
        </div>
      </div>

      {/* User Stats Card */}
      {userStats && (
        <div className="user-stats-card card">
          <div className="stats-header">
            <h3>Your Progress</h3>
            <div className="user-rank">
              <Trophy size={20} />
              <span>Rank: #{userStats.rank || 'N/A'}</span>
            </div>
          </div>
          <div className="stats-grid">
            <div className="stat-item">
              <Award className="stat-icon" />
              <div className="stat-info">
                <span className="stat-value">{userStats.points || 0}</span>
                <span className="stat-label">Points</span>
              </div>
            </div>
            <div className="stat-item">
              <TrendingUp className="stat-icon" />
              <div className="stat-info">
                <span className="stat-value">{userStats.level || 1}</span>
                <span className="stat-label">Level</span>
              </div>
            </div>
            <div className="stat-item">
              <Star className="stat-icon" />
              <div className="stat-info">
                <span className="stat-value">{userStats.achievements_count || 0}</span>
                <span className="stat-label">Achievements</span>
              </div>
            </div>
            <div className="stat-item">
              <Users className="stat-icon" />
              <div className="stat-info">
                <span className="stat-value">{userStats.learning_paths_completed || 0}</span>
                <span className="stat-label">Paths Completed</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard Table */}
      <div className="leaderboard-container card">
        <div className="leaderboard-header">
          <h3>Top Learners</h3>
          <span className="total-users">{leaderboard.length} users</span>
        </div>

        <div className="leaderboard-list">
          {leaderboard.length > 0 ? (
            leaderboard.map((user, index) => {
              const rankBadge = getRankBadge(user.rank);
              const isCurrentUser = user.username === user?.username;
              
              return (
                <div 
                  key={user.rank} 
                  className={`leaderboard-item ${isCurrentUser ? 'current-user' : ''}`}
                >
                  <div className="rank">
                    <span 
                      className="rank-badge"
                      style={{ backgroundColor: rankBadge.color }}
                    >
                      {rankBadge.emoji}
                    </span>
                  </div>
                  
                  <div className="user-info">
                    <div className="avatar">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div className="user-details">
                      <span className="username">{user.username}</span>
                      <span className="level">Level {user.level}</span>
                    </div>
                  </div>
                  
                  <div className="user-stats">
                    <div className="points">
                      <Award size={16} />
                      {user.points} points
                    </div>
                    <div className="achievements">
                      <Star size={16} />
                      {user.badges_count || 0} achievements
                    </div>
                  </div>
                  
                  {isCurrentUser && (
                    <div className="current-user-badge">You</div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="empty-state">
              <Trophy size={48} />
              <h3>No users on leaderboard yet</h3>
              <p>Be the first to earn points and climb the ranks!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;