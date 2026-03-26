    import { defineStore } from "pinia";
import { getStatuses, createStatus, updateStatus, deleteStatus } from "../../services/statusService.js";

export const useStatusStore = defineStore('status', {
    state: () => ({
        statuses: [],
        loading: false,
        error: null,
        currentProjectId: null
    }),

    getters: {
        allStatuses: (state) => state.statuses,
        isLoading: (state) => state.loading,
        hasError: (state) => state.error,
        getStatusById: (state) => (id) => state.statuses.find(s => s.id === id)
    },

    actions: {
        async fetchStatuses() {
            this.loading = true;
            this.error = null;
            
            try {
                const response = await getStatuses();
                this.statuses = response.data.data || response.data || [];
                return response;
            } catch (error) {
                this.error = error.response?.data?.message || 'Erreur chargement statuts';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        
        // Créer un statut
        async createNewStatus(statusData) {
            this.loading = true;
            this.error = null;
            
            try {
                const response = await createStatus(statusData);
                const newStatus = response.data.data || response.data;
                
                if (newStatus) {
                    this.statuses.push(newStatus);
                }
                
                return response;
            } catch (error) {
                this.error = error.response?.data?.message || 'Erreur création statut';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        
        // Modifier un statut
        async updateExistingStatus(statusId, statusData) {
            this.loading = true;
            this.error = null;
            
            try {
                const response = await updateStatus(statusId, statusData);
                const updatedStatus = response.data.data || response.data;
                
                if (updatedStatus) {
                    const index = this.statuses.findIndex(s => s.id === statusId);
                    if (index !== -1) {
                        this.statuses[index] = updatedStatus;
                    }
                }
                
                return response;
            } catch (error) {
                // Gérer l'erreur personnalisée de couleur
                if (error.message === 'Cette couleur est déjà utilisée par un autre statut') {
                    this.error = error.message;
                    throw new Error('COULEUR_DEJA_UTILISEE'); // Erreur spéciale pour le frontend
                }
                
                this.error = error.response?.data?.message || 'Erreur mise à jour statut';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        
        // Supprimer un statut
        async deleteExistingStatus(statusId) {
            this.loading = true;
            this.error = null;
            
            try {
                await deleteStatus(statusId);
                this.statuses = this.statuses.filter(s => s.id !== statusId);
                return { success: true };
            } catch (error) {
                this.error = error.response?.data?.message || 'Erreur suppression statut';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        
        // Vider les erreurs
        clearError() {
            this.error = null;
        },
        
        // Réinitialiser le store
        resetStore() {
            this.statuses = [];
            this.loading = false;
            this.error = null;
            this.currentProjectId = null;
        }
    }
});
