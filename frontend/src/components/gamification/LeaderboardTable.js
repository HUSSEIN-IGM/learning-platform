import React from 'react';
import { Award, Star } from 'lucide-react';

const LeaderboardTable = ({ users, compact = false }) => {
  const getRankBadge = (rank) => {
    if (rank === 1) return { emoji: '🥇', color: '#FFD700' };
    if (rank === 2) return { emoji: '🥈', color: '#C0C0C0' };
    if (rank === 3) return { emoji: '🥉', color: '#CD7F32' };
    return { emoji: `#${rank}`, color: '#6c757d' };
  };

  return (
    <div className="leaderboard-table">
      {users.map((user) => {
        const rankBadge = getRankBadge(user.rank);
        
        return (
          <div key={user.rank} className="leaderboard-item">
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
                {!compact && <span className="level">Level {user.level}</span>}
              </div>
            </div>
            
            <div className="user-stats">
              <div className="points">
                <Award size={16} />
                {user.points} points
              </div>
              {!compact && (
                <div className="achievements">
                  <Star size={16} />
                  {user.badges_count || 0} achievements
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default LeaderboardTable;