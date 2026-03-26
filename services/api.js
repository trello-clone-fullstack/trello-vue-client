import axios from 'axios';

// Configuration de base d'Axios
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache'
    }
});

// Intercepteur de requête : Ajoute le token automatiquement
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Logger la requête (optionnel)
        console.log(`${config.method?.toUpperCase()} ${config.url}`, config.data);
        
        return config;
    },
    (error) => {
        console.error('Erreur requête:', error);
        return Promise.reject(error);
    }
);

// Intercepteur de réponse : Gère les erreurs 401/403
api.interceptors.response.use(
    (response) => {
    
        console.log(`${response.config.method?.toUpperCase()} ${response.config.url} - ${response.status}`);
        return response;
    },
    (error) => {
        // Logger l'erreur
        console.error(` ${error.config?.method?.toUpperCase()} ${error.config?.url} - ${error.response?.status}`);
        
        // Erreur 401 = Non authentifié ou token expiré
        if (error.response?.status === 401) {
            console.log(' Token expiré ou invalide, déconnexion...');
            // Nettoyer le localStorage
            localStorage.removeItem('access_token');
            localStorage.removeItem('user');
            
            // Rediriger vers login (si on est dans un navigateur)
            if (typeof window !== 'undefined') {
                window.location.href = '/login';
            }
        }
        
        // Erreur 403 = Accès interdit
        if (error.response?.status === 403) {
            console.error(' Accès interdit : permissions insuffisantes');
        }
        
        // Erreur 500 = Erreur serveur
        if (error.response?.status === 500) {
            console.error('Erreur serveur interne');
        }
        
        return Promise.reject(error);
    }
);

export default api;
