import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// API functions
export const linkAPI = {
  // Get all links
    getAllLinks: async () => {
        try {
        const response = await api.get('/links/');
        return response.data;
        } catch (error) {
        console.error('Error fetching links:', error);
        throw error;
        }
    },

    // Create a new short link
    createLink: async (longUrl, customAlias = '') => {
        try {
        const response = await api.post('/links/create/', {
            long_url: longUrl,
            custom_alias: customAlias,
        });
        return response.data;
        } catch (error) {
        console.error('Error creating link:', error);
        throw error;
        }
    },

    // Get link details with analytics
    getLinkDetails: async (shortCode) => {
        try {
        const response = await api.get(`/links/${shortCode}/`);
        return response.data;
        } catch (error) {
        console.error('Error fetching link details:', error);
        throw error;
        }
    },

  // Delete a link
    deleteLink: async (shortCode) => {
        try {
        const response = await api.delete(`/links/${shortCode}/delete/`);
        return response.data;
        } catch (error) {
        console.error('Error deleting link:', error);
        throw error;
        }
    },
};

export default api;