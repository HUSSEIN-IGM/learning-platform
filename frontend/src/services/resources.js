import api from './api';
import { mockResources } from './mockData';

export const resourcesService = {
  async getResources(params = {}) {
    try {
      const response = await api.get('/resources', { params });
      return response.data;
    } catch (error) {
      console.warn('Backend not available, using mock data for resources');
      return new Promise(resolve => {
        setTimeout(() => {
          let filteredResources = mockResources.resources;
          
          // Apply filters
          if (params.type) {
            filteredResources = filteredResources.filter(resource => 
              resource.resource_type === params.type
            );
          }
          
          resolve({
            ...mockResources,
            resources: filteredResources,
            total: filteredResources.length
          });
        }, 500);
      });
    }
  },

  async getResource(id) {
    try {
      const response = await api.get(`/resources/${id}`);
      return response.data;
    } catch (error) {
      console.warn('Backend not available, using mock data for resource');
      return new Promise(resolve => {
        setTimeout(() => {
          const resource = mockResources.resources.find(r => r.id === parseInt(id));
          resolve(resource || null);
        }, 500);
      });
    }
  },

  async createResource(data) {
    const response = await api.post('/resources', data);
    return response.data;
  },

  async updateResource(id, data) {
    const response = await api.put(`/resources/${id}`, data);
    return response.data;
  },

  async deleteResource(id) {
    const response = await api.delete(`/resources/${id}`);
    return response.data;
  },

  async rateResource(resourceId, rating) {
    try {
      const response = await api.post(`/resources/${resourceId}/rate`, { rating });
      return response.data;
    } catch (error) {
      console.warn('Backend not available, mock rating successful');
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({ message: 'Resource rated successfully' });
        }, 500);
      });
    }
  },

  async commentResource(resourceId, content) {
    try {
      const response = await api.post(`/resources/${resourceId}/comment`, { content });
      return response.data;
    } catch (error) {
      console.warn('Backend not available, mock comment successful');
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({ 
            message: 'Comment added successfully',
            comment: {
              id: Date.now(),
              content,
              user_username: 'current_user',
              created_at: new Date().toISOString()
            }
          });
        }, 500);
      });
    }
  },

  async getMyResources() {
    try {
      const response = await api.get('/resources/my-resources');
      return response.data;
    } catch (error) {
      console.warn('Backend not available, returning empty my resources');
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({ resources: [] });
        }, 500);
      });
    }
  }
};