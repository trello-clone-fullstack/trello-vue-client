import { defineStore } from 'pinia';
import { login, register, logout } from '../../services/authService.js';

export const useUserStore = defineStore('user', {
    state: () => ({
        user: JSON.parse(localStorage.getItem('user')) || null,
        token: localStorage.getItem('access_token') || null,
        isAuthenticated: !!(localStorage.getItem('access_token') && localStorage.getItem('user')),
        loading: false,
        error: null
    }),

    getters: {
        isLoggedIn: (state) => !!state.token && !!state.user,
        userName: (state) => {
            if (!state.user) return '';
            
            if (state.user.name) {
                return state.user.name;
            }
            // Combiner firstname et lastname
            if (state.user.firstname && state.user.lastname) {
                return `${state.user.firstname} ${state.user.lastname}`;
            }
            // Fallback sur email si disponible
            return state.user.email || 'Utilisateur';
        },
        userEmail: (state) => state.user?.email || ''
    },
    
    actions: {
        // Initialiser l'état depuis localStorage
        initializeAuth() {
            const token = localStorage.getItem('access_token');
            const user = localStorage.getItem('user');
            
            if (token && user) {
                this.token = token;
                this.user = JSON.parse(user);
                this.isAuthenticated = true;
            }
        },
        
        async loginUser(credentials) {
            this.loading = true;
            this.error = null;
            
            try {
                const response = await login(credentials);
                this.user = response.data.user;
                this.token = response.data.access_token;
                
                // Sauvegarder dans localStorage pour persistance
                if (response.data.access_token) {
                    localStorage.setItem('access_token', response.data.access_token);
                    localStorage.setItem('user', JSON.stringify(response.data.user));
                }
                
                this.isAuthenticated = true;
                return response;
            } catch (error) {
                this.error = error.response?.data?.message || 'Connexion échouée';
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async registerUser(userData) {
            this.loading = true;
            this.error = null;
            
            try {
                console.log('Store registerUser appelé avec:', userData);
                const response = await register(userData);
                console.log('Store registerUser réponse:', response.data);
                
                this.user = response.data.user;
                return response;
            } catch (error) {
                console.error('Store registerUser error:', error);
                this.error = error.response?.data?.message || 'Inscription échouée';
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async logoutUser() {
            this.loading = true;
            this.error = null;
            
            try {
                await logout();
                
                this.user = null;
                this.token = null;
                this.isAuthenticated = false;
            } catch (error) {
                console.error('Déconnexion échouée:', error);
                // Même en cas d'erreur, on déconnecte côté frontend
                this.user = null;
                this.token = null;
                this.isAuthenticated = false;
            } finally {
                this.loading = false;
            }
        },

        checkAuth() {
            const token = localStorage.getItem('access_token');
            const user = localStorage.getItem('user');
            
            if (token && user) {
                this.token = token;
                this.user = JSON.parse(user);
                this.isAuthenticated = true;
            } else {
                this.user = null;
                this.token = null;
                this.isAuthenticated = false;
            }
        }
    }
});