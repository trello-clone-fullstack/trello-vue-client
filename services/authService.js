import { default as api } from './api.js';

export const register = async (userData) => {
    try {
        console.log('Données envoyées:', userData);
        const response = await api.post('/register', userData);
        console.log('Réponse API:', response.data);
        
        if (response.data.user) {
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        
        return response;
    } catch (error) {
        console.error('Register error:', error.response?.data || error);
        throw error;
    }
}
export const login = async (credentials) => {
    try {
        const response = await api.post('/login', credentials);
        
        if (response.data.access_token) {
            localStorage.setItem('access_token', response.data.access_token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        
        return response;
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
}

export const logout = async () => {
    try {
        const token = localStorage.getItem('access_token');
        if (!token) {
            localStorage.removeItem('user');
            return { success: false };
        }

        const response = await api.post('/logout', {});
        
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
        
        return response;
    } catch (error) {

        return { success: false, error }; 
    }
}