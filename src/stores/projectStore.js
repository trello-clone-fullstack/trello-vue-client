import { defineStore } from 'pinia';
import { getProjects, createProject, updateProject, deleteProject } from '../../services/projectService.js';



export const useProjectStore = defineStore('project', {
    state: () => ({
        projects: [],
        loading: false,
        error: null,
        currentProject: null,
        lastFetch: null
    }),
getters: {
    allProjects: (state) => state.projects,
    isLoading: (state) => state.loading,
    hasError: (state) => state.error,
    getProjectById: (state) => (id) => state.projects.find(p => p.id === id),
    projectsCount: (state) => state.projects.length
},
actions: {
    async fetchProjects(forceRefresh = false) {
        const now = Date.now();
        const fiveMinutes = 5 * 60 * 1000;
        
        if (!forceRefresh && this.projects.length > 0 && this.lastFetch && (now - this.lastFetch) < fiveMinutes) {
            return { data: { data: this.projects } };
        }

        this.loading = true;
        this.error = null;
        
        try {
            const response = await getProjects();
            this.projects = response.data.data || response.data || [];
            this.lastFetch = now;
            return response;
        } catch (error) {
            this.error = error.response?.data?.message || 'Erreur chargement projets';
            throw error;
        } finally {
            this.loading = false;
        }
    },

    async fetchProject(projectId) {
        this.loading = true;
        this.error = null;
        
        try {
            // Utiliser le endpoint show du controller (si disponible) ou filtrer depuis tous les projets
            await this.fetchProjects();
            const project = this.projects.find(p => p.id == projectId);
            
            if (!project) {
                throw new Error('Projet non trouvé');
            }
            
            return { data: { data: project } };
        } catch (error) {
            this.error = error.response?.data?.message || 'Erreur chargement projet';
            throw error;
        } finally {
            this.loading = false;
        }
    },

    async createProject(projectData) {
        this.loading = true;
        this.error = null;
        
        try {
            const response = await createProject(projectData);
            console.log('Réponse création projet:', response);
            
            let newProject = null;
            if (response.data?.data) {
                newProject = response.data.data;
            } else if (response.data) {
                newProject = response.data;
            }
            
            if (newProject) {
                console.log('Nouveau projet à ajouter:', newProject);
                this.projects.push(newProject);
            } else {
                console.warn('Aucune donnée de projet retournée par l\'API');
                await this.fetchProjects(true);
            }
            
            return response;
        } catch (error) {
            console.error('Erreur création projet:', error);
            this.error = error.response?.data?.message || 'Erreur création projet';
            throw error;
        } finally {
            this.loading = false;
        }
    },

    async updateProject(projectId, projectData) {
        this.loading = true;
        this.error = null;
        
        try {
            const response = await updateProject(projectId, projectData);
            const updatedProject = response.data.data || response.data;
            if (updatedProject) {
                const index = this.projects.findIndex(p => p.id === projectId);
                if (index !== -1) {
                    this.projects[index] = updatedProject;
                }
            }
            return response;
        } catch (error) {
            this.error = error.response?.data?.message || 'Erreur mise à jour projet';
            throw error;
        } finally {
            this.loading = false;
        }
    },

    async deleteProject(projectId) {
        this.loading = true;
        this.error = null;
        
        try {
            await deleteProject(projectId);
            this.projects = this.projects.filter(p => p.id !== projectId);
            return { success: true };
        } catch (error) {
            this.error = error.response?.data?.message || 'Erreur suppression projet';
            throw error;
        } finally {
            this.loading = false;
        }
    },

    clearError() {
        this.error = null;
    },

    async refreshProjects() {
        return this.fetchProjects(true);
    },

    resetStore() {
        this.projects = [];
        this.loading = false;
        this.error = null;
        this.currentProject = null;
        this.lastFetch = null;
    }
}
    
})
    
