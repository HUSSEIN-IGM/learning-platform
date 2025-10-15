import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { gamificationService } from '../../services/gamification';
import { Target, Calendar, Award, Users, Clock } from 'lucide-react';

const Challenges = () => {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState([]);
  const [userAchievements, setUserAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('active');

  useEffect(() => {
    fetchChallenges();
    fetchUserAchievements();
  }, []);

  const fetchChallenges = async () => {
    try {
      const response = await gamificationService.getChallenges();
      setChallenges(response.challenges || []);
    } catch (error) {
      console.error('Error fetching challenges:', error);
    }
  };

  const fetchUserAchievements = async () => {
    try {
      const response = await gamificationService.getUserAchievements();
      setUserAchievements(response.achievements || []);
    } catch (error) {
      console.error('Error fetching achievements:', error);
    } finally {
      setLoading(false);
    }
  };

  const participateInChallenge = async (challengeId) => {
    try {
      await gamificationService.participateInChallenge(challengeId);
      // Refresh challenges to update participation status
      fetchChallenges();
    } catch (error) {
      console.error('Error participating in challenge:', error);
    }
  };

  const isChallengeActive = (challenge) => {
    const now = new Date();
    const startDate = new Date(challenge.start_date);
    const endDate = new Date(challenge.end_date);
    return now >= startDate && now <= endDate;
  };

  const filteredChallenges = challenges.filter(challenge => 
    activeTab === 'active' ? isChallengeActive(challenge) : !isChallengeActive(challenge)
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
          <h1>Challenges & Achievements</h1>
          <p>Complete challenges and earn rewards</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tabs-navigation">
        <button 
          className={`tab-button ${activeTab === 'active' ? 'active' : ''}`}
          onClick={() => setActiveTab('active')}
        >
          <Target size={18} />
          Active Challenges
        </button>
        <button 
          className={`tab-button ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          <Award size={18} />
          Your Achievements
        </button>
      </div>

      {activeTab === 'active' ? (
        /* Active Challenges */
        <div className="challenges-grid">
          {filteredChallenges.length > 0 ? (
            filteredChallenges.map(challenge => (
              <div key={challenge.id} className="challenge-card card">
                <div className="challenge-header">
                  <div className="challenge-type">
                    <Target size={20} />
                    <span>{challenge.challenge_type.replace('_', ' ')}</span>
                  </div>
                  <div className="challenge-status active">
                    Active
                  </div>
                </div>

                <h3 className="challenge-title">{challenge.title}</h3>
                <p className="challenge-description">{challenge.description}</p>

                <div className="challenge-details">
                  <div className="detail-item">
                    <Calendar size={16} />
                    <span>
                      {new Date(challenge.start_date).toLocaleDateString()} - {' '}
                      {new Date(challenge.end_date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="detail-item">
                    <Target size={16} />
                    <span>Target: {challenge.target_value} {challenge.challenge_type}</span>
                  </div>
                </div>

                <div className="challenge-rewards">
                  <div className="reward-item">
                    <Award size={16} />
                    <span>{challenge.points_reward} points</span>
                  </div>
                  {challenge.badge_reward && (
                    <div className="reward-item">
                      <span>🏆 {challenge.badge_reward}</span>
                    </div>
                  )}
                </div>

                <button 
                  className="btn btn-primary w-100"
                  onClick={() => participateInChallenge(challenge.id)}
                >
                  Participate in Challenge
                </button>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <Target size={48} />
              <h3>No active challenges</h3>
              <p>Check back later for new challenges and opportunities to earn rewards!</p>
            </div>
          )}
        </div>
      ) : (
        /* User Achievements */
        <div className="achievements-grid">
          {userAchievements.length > 0 ? (
            userAchievements.map(achievement => (
              <div key={achievement.id} className="achievement-card card">
                <div className="achievement-icon">
                  <Award size={32} />
                </div>
                <div className="achievement-content">
                  <h3 className="achievement-title">{achievement.name}</h3>
                  <p className="achievement-description">{achievement.description}</p>
                  <div className="achievement-meta">
                    <div className="achievement-reward">
                      +{achievement.points_reward} points
                    </div>
                    <div className="achievement-date">
                      <Clock size={14} />
                      Earned on {new Date(achievement.achieved_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <Award size={48} />
              <h3>No achievements yet</h3>
              <p>Complete learning paths and challenges to earn your first achievements!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Challenges;