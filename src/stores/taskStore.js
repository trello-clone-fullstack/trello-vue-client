import { defineStore } from "pinia";
import { getTasks, getProjectTasks, createTask, updateTask, updateTaskStatus, deleteTask } from "../../services/taskService.js";

export const useTaskStore = defineStore('task', {
    state: () => ({
        tasks: [],
        loading: false,
        error: null,
        currentProjectId: null
    }),
    
    getters: {
        allTasks: (state) => state.tasks,
        isLoading: (state) => state.loading,
        hasError: (state) => state.error,
        getTaskById: (state) => (id) => state.tasks.find(t => t.id === id),
        getTasksByProject: (state) => (projectId) => state.tasks.filter(t => t.project_id === projectId),
        getTasksByStatus: (state) => (statusId) => {
            const tasks = state.tasks.filter(t => t.status_id === statusId).sort((a, b) => (a.position || 0) - (b.position || 0));
            console.log(`Tâches pour status ${statusId}:`, tasks.map(t => ({id: t.id, name: t.task_name, position: t.position})));
            return tasks;
        }
    },

    actions: {
        async fetchTasks() {
            this.loading = true;
            this.error = null;
            
            try {
                const response = await getTasks();
                this.tasks = response.data.data || response.data || [];
                return response;
            } catch (error) {
                this.error = error.response?.data?.message || 'Erreur chargement tâches';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        
        async fetchProjectTasks(projectId) {
            this.loading = true;
            this.error = null;
            this.currentProjectId = projectId;
            
            // Réinitialiser les tâches pour éviter le mélange entre projets
            this.tasks = [];
            
            try {
                const response = await getProjectTasks(projectId);
                // Ne garder que les tâches de ce projet spécifique
                const receivedTasks = response.data.data || response.data || [];
                console.log(`API a retourné ${receivedTasks.length} tâches pour le projet ${projectId}:`, receivedTasks.map(t => ({id: t.id, name: t.task_name, project_id: t.project_id})));
                
                // Filtrer pour s'assurer qu'il n'y a pas de tâches d'autres projets
                // Utiliser une comparaison stricte et convertir en nombre pour éviter les problèmes
                this.tasks = receivedTasks.filter(task => {
                    const taskProjectId = parseInt(task.project_id);
                    const currentProjectId = parseInt(projectId);
                    const matches = taskProjectId === currentProjectId;
                    if (!matches) {
                        console.log(`Tâche ${task.id} ignorée: project_id=${task.project_id} attendu=${projectId}`);
                    }
                    return matches;
                });
                console.log(`Tâches stockées après filtrage: ${this.tasks.length}`);
                return response;
            } catch (error) {
                this.error = error.response?.data?.message || 'Erreur chargement tâches du projet';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        
        async createNewTask(taskData) {
            this.loading = true;
            this.error = null;
            
            try {
                const response = await createTask(taskData);
                const newTask = response.data.data || response.data;
                
                if (newTask) {
                    this.tasks.push(newTask);
                }
                
                return response;
            } catch (error) {
                this.error = error.response?.data?.message || 'Erreur création tâche';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        
        async updateExistingTask(taskId, taskData) {
            this.loading = true;
            this.error = null;
            
            try {
                const response = await updateTask(taskId, taskData);
                const updatedTask = response.data.data || response.data;
                
                if (updatedTask) {
                    const index = this.tasks.findIndex(t => t.id === taskId);
                    if (index !== -1) {
                        this.tasks[index] = updatedTask;
                    }
                }
                
                return response;
            } catch (error) {
                this.error = error.response?.data?.message || 'Erreur mise à jour tâche';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        
        async updateTaskStatusOnly(taskId, statusId) {
            this.loading = true;
            this.error = null;
            
            try {
                const response = await updateTaskStatus(taskId, statusId);
                const updatedTask = response.data.data || response.data;
                
                if (updatedTask) {
                    const index = this.tasks.findIndex(t => t.id === taskId);
                    if (index !== -1) {
                        this.tasks[index] = updatedTask;
                    }
                }
                
                return response;
            } catch (error) {
                this.error = error.response?.data?.message || 'Erreur mise à jour statut tâche';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        
        async deleteExistingTask(taskId) {
            this.loading = true;
            this.error = null;
            
            try {
                await deleteTask(taskId);
                this.tasks = this.tasks.filter(t => t.id !== taskId);
                return { success: true };
            } catch (error) {
                this.error = error.response?.data?.message || 'Erreur suppression tâche';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        
        clearError() {
            this.error = null;
        },
        
        resetStore() {
            this.tasks = [];
            this.loading = false;
            this.error = null;
            this.currentProjectId = null;
        },
        
        updateTaskPositionLocally(taskId, statusId, position) {
            const taskIndex = this.tasks.findIndex(t => t.id === taskId);
            if (taskIndex !== -1) {
                this.tasks[taskIndex] = {
                    ...this.tasks[taskIndex],
                    status_id: statusId,
                    position: position
                };
            }
        },

        async refreshTasksByStatus(statusId, taskId = null, oldStatusId = null) {
            try {
                console.log(`Début refreshTasksByStatus - statusId: ${statusId}, taskId: ${taskId}, oldStatusId: ${oldStatusId}`);
                console.log('Tâches avant nettoyage:', this.tasks.map(t => ({id: t.id, name: t.task_name, status_id: t.status_id})));
                
                const response = await getProjectTasks(this.currentProjectId);
                const allTasks = response.data.data || response.data || [];
                
                // Filtrer pour ne garder que les tâches du statut spécifique
                const statusTasks = allTasks.filter(task => {
                    const taskProjectId = parseInt(task.project_id);
                    const currentProjectId = parseInt(this.currentProjectId);
                    return taskProjectId === currentProjectId && task.status_id === statusId;
                });

                console.log('Nouvelles tâches du statut:', statusTasks.map(t => ({id: t.id, name: t.task_name, status_id: t.status_id})));

                // Nettoyer toutes les tâches du statut cible
                this.tasks = this.tasks.filter(t => t.status_id !== statusId);
                console.log('Après suppression du statut cible:', this.tasks.map(t => ({id: t.id, name: t.task_name, status_id: t.status_id})));

                // Si c'est un déplacement entre statuts, nettoyer spécifiquement l'ancienne occurrence
                if (taskId && oldStatusId && oldStatusId !== statusId) {
                    const beforeCount = this.tasks.length;
                    this.tasks = this.tasks.filter(t => !(t.id === taskId));
                    const afterCount = this.tasks.length;
                    console.log(`Nettoyé ${beforeCount - afterCount} ancienne occurrence de la tâche ${taskId}`);
                }

                // Ajouter les nouvelles tâches
                this.tasks.push(...statusTasks);
                console.log('Final - tâches totales:', this.tasks.map(t => ({id: t.id, name: t.task_name, status_id: t.status_id})));
                
                console.log(`Rechargé ${statusTasks.length} tâches pour le statut ${statusId}`);
            } catch (error) {
                console.error('Erreur rechargement tâches par statut:', error);
                throw error;
            }
        }
    }
});