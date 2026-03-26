import { defineStore } from 'pinia';
import { useProjectStore } from './projectStore.js';
import { useTaskStore } from './taskStore.js';
import { useStatusStore } from './statusStore.js';

export const useStatisticsStore = defineStore('statistics', {
    state: () => ({
        loading: false,
        error: null,
        lastCalculation: null
    }),

    getters: {
        // Statistiques générales
        totalProjects: () => {
            const projectStore = useProjectStore();
            return projectStore.projects.length;
        },

        totalTasks: () => {
            const taskStore = useTaskStore();
            return taskStore.tasks.length;
        },

        tasksByStatus: () => {
            const taskStore = useTaskStore();
            const statusStore = useStatusStore();
            
            return statusStore.statuses.map(status => ({
                id: status.id,
                name: status.status_name,
                color: status.color,
                count: taskStore.tasks.filter(task => task.status_id === status.id).length
            }));
        },

        completedTasks: () => {
            const statusStore = useStatusStore();
            const taskStore = useTaskStore();
            
            // Trouver le statut "terminé" ou similaire
            const completedStatus = statusStore.statuses.find(status => 
                status.status_name.toLowerCase().includes('termin') || 
                status.status_name.toLowerCase().includes('complet') ||
                status.status_name.toLowerCase().includes('done')
            );
            
            if (completedStatus) {
                return taskStore.tasks.filter(task => task.status_id === completedStatus.id).length;
            }
            
            return 0;
        },

        inProgressTasks: () => {
            const statusStore = useStatusStore();
            const taskStore = useTaskStore();
            
            // Trouver le statut "en cours" ou similaire
            const inProgressStatus = statusStore.statuses.find(status => 
                status.status_name.toLowerCase().includes('cours') || 
                status.status_name.toLowerCase().includes('progress')
            );
            
            if (inProgressStatus) {
                return taskStore.tasks.filter(task => task.status_id === inProgressStatus.id).length;
            }
            
            return 0;
        },

        // Calcul de productivité basé sur le drag and drop
        productivityRate: () => {
            const totalTasks = useStatisticsStore().totalTasks;
            const completedTasks = useStatisticsStore().completedTasks;
            
            if (totalTasks === 0) return 0;
            return Math.round((completedTasks / totalTasks) * 100);
        },

        // Statistiques par projet
        projectStatistics: () => {
            const projectStore = useProjectStore();
            const taskStore = useTaskStore();
            const statusStore = useStatusStore();
            
            return projectStore.projects.map(project => {
                const projectTasks = taskStore.tasks.filter(task => task.project_id === project.id);
                
                const tasksByStatus = statusStore.statuses.map(status => ({
                    statusName: status.status_name,
                    count: projectTasks.filter(task => task.status_id === status.id).length
                }));

                const completedStatus = statusStore.statuses.find(status => 
                    status.status_name.toLowerCase().includes('termin') || 
                    status.status_name.toLowerCase().includes('complet') ||
                    status.status_name.toLowerCase().includes('done')
                );

                const completedCount = completedStatus 
                    ? projectTasks.filter(task => task.status_id === completedStatus.id).length
                    : 0;

                const productivity = projectTasks.length > 0 
                    ? Math.round((completedCount / projectTasks.length) * 100)
                    : 0;

                return {
                    id: project.id,
                    name: project.project_name,
                    totalTasks: projectTasks.length,
                    completedTasks: completedCount,
                    productivity: productivity,
                    tasksByStatus: tasksByStatus
                };
            });
        },

        // 
    },

    actions: {
        // Rafraîchir toutes les données pour les statistiques
        async refreshStatistics() {
            this.loading = true;
            this.error = null;
            
            try {
                const projectStore = useProjectStore();
                const taskStore = useTaskStore();
                const statusStore = useStatusStore();
                
                // Charger toutes les données nécessaires
                await Promise.all([
                    projectStore.fetchProjects(),
                    taskStore.fetchTasks(),
                    statusStore.fetchStatuses()
                ]);
                
                this.lastCalculation = new Date();
                
                return {
                    totalProjects: this.totalProjects,
                    totalTasks: this.totalTasks,
                    completedTasks: this.completedTasks,
                    productivityRate: this.productivityRate,
                    projectStatistics: this.projectStatistics,
                };
            } catch (error) {
                this.error = error.message || 'Erreur lors du calcul des statistiques';
                throw error;
            } finally {
                this.loading = false;
            }
        },

        // Calculer la productivité pour un projet spécifique
        calculateProjectProductivity(projectId) {
            const projectStats = this.projectStatistics.find(p => p.id === projectId);
            return projectStats ? projectStats.productivity : 0;
        },

        // Vérifier si toutes les tâches sont terminées
        isAllTasksCompleted(projectId = null) {
            const taskStore = useTaskStore();
            const statusStore = useStatusStore();
            
            const completedStatus = statusStore.statuses.find(status => 
                status.status_name.toLowerCase().includes('termin') || 
                status.status_name.toLowerCase().includes('complet') ||
                status.status_name.toLowerCase().includes('done')
            );

            if (!completedStatus) return false;

            const tasks = projectId 
                ? taskStore.tasks.filter(task => task.project_id === projectId)
                : taskStore.tasks;

            if (tasks.length === 0) return false;

            return tasks.every(task => task.status_id === completedStatus.id);
        },

        clearError() {
            this.error = null;
        },

        resetStore() {
            this.loading = false;
            this.error = null;
            this.lastCalculation = null;
        }
    }
});
