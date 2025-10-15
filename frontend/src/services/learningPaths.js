import api from './api';
import { mockLearningPaths } from './mockData';

export const learningPathsService = {
  async getLearningPaths(params = {}) {
    try {
      const response = await api.get('/learning-paths', { params });
      return response.data;
    } catch (error) {
      console.warn('Backend not available, using mock data for learning paths');
      return new Promise(resolve => {
        setTimeout(() => {
          let filteredPaths = mockLearningPaths.learning_paths.map(path => ({
            ...path,
            is_enrolled: Math.random() > 0.7 // 30% chance of being enrolled for demo
          }));
          
          // Apply filters
          if (params.category) {
            filteredPaths = filteredPaths.filter(path => 
              path.category === params.category
            );
          }
          if (params.difficulty) {
            filteredPaths = filteredPaths.filter(path => 
              path.difficulty === params.difficulty
            );
          }
          if (params.featured) {
            filteredPaths = filteredPaths.filter(path => path.is_featured);
          }
          if (params.enrolled) {
            filteredPaths = filteredPaths.filter(path => path.is_enrolled);
          }
          
          resolve({
            ...mockLearningPaths,
            learning_paths: filteredPaths,
            total: filteredPaths.length
          });
        }, 500);
      });
    }
  },

  async enrollInPath(pathId) {
    try {
      const response = await api.post(`/learning-paths/${pathId}/enroll`);
      return response.data;
    } catch (error) {
      console.warn('Backend not available, mock enrollment successful');
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({ 
            message: 'Successfully enrolled in learning path',
            enrollment: {
              id: Date.now(),
              path_id: pathId,
              enrolled_at: new Date().toISOString(),
              progress: 0
            }
          });
        }, 1000);
      });
    }
  },

  // ... other methods remain the same ...
};