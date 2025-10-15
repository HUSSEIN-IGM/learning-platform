import api from './api';
import { mockLeaderboard, mockChallenges, mockUserStats, mockUserAchievements } from './mockData';

export const gamificationService = {
  async getLeaderboard(params = {}) {
    try {
      const response = await api.get('/gamification/leaderboard', { params });
      return response.data;
    } catch (error) {
      console.warn('Backend not available, using mock data for leaderboard');
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(mockLeaderboard);
        }, 500);
      });
    }
  },

  async getUserAchievements() {
    try {
      const response = await api.get('/gamification/achievements');
      return response.data;
    } catch (error) {
      console.warn('Backend not available, using mock data for achievements');
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(mockUserAchievements);
        }, 500);
      });
    }
  },

  async getChallenges() {
    try {
      const response = await api.get('/gamification/challenges');
      return response.data;
    } catch (error) {
      console.warn('Backend not available, using mock data for challenges');
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(mockChallenges);
        }, 500);
      });
    }
  },

  async getUserStats() {
    try {
      const response = await api.get('/gamification/user/stats');
      return response.data;
    } catch (error) {
      console.warn('Backend not available, using mock data for user stats');
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(mockUserStats);
        }, 500);
      });
    }
  },

  async getPlatformStats() {
    try {
      const response = await api.get('/gamification/platform-stats');
      return response.data;
    } catch (error) {
      console.warn('Backend not available, using mock platform stats');
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({
            total_paths: 4,
            total_users: 5,
            total_resources: 4,
            total_achievements: 3
          });
        }, 500);
      });
    }
  },

  async participateInChallenge(challengeId) {
    try {
      const response = await api.post(`/gamification/challenges/${challengeId}/participate`);
      return response.data;
    } catch (error) {
      console.warn('Backend not available, mock challenge participation');
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({ message: 'Successfully participated in challenge' });
        }, 500);
      });
    }
  }
};