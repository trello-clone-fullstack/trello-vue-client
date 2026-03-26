import api from './api.js';

// Récupérer toutes les tâches
export const getTasks = async () => {
    const response = await api.get('/tasks');
    return response;
};

// Récupérer les tâches d'un projet
export const getProjectTasks = async (projectId) => {
    const response = await api.get(`/tasks?project_id=${projectId}`);
    return response;
};

// Créer une tâche
export const createTask = async (taskData) => {
    const response = await api.post('/tasks', {
        task_name: taskData.task_name,
        description: taskData.description,
        project_id: taskData.project_id,
        status_id: taskData.status_id || null  // Le backend assignera le status par défaut
    });
    return response;
};

// Mettre à jour une tâche
export const updateTask = async (taskId, taskData) => {
    const response = await api.put(`/tasks/${taskId}`, {
        task_name: taskData.task_name,
        description: taskData.description,
        status_id: taskData.status_id
    });
    return response;
};

// Mettre à jour le statut d'une tâche (pour drag & drop)
export const updateTaskStatus = async (taskId, statusId) => {
    const response = await api.put(`/tasks/${taskId}`, {
        status_id: statusId
    });
    return response;
};

// Supprimer une tâche
export const deleteTask = async (taskId) => {
    const response = await api.delete(`/tasks/${taskId}`);
    return response;
};