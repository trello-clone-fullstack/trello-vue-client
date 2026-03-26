import api from './api.js';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const taskPositionService = {
  /**
   * Met à jour la position d'une tâche (drag and drop)
   */
  async updateTaskPosition(taskId, statusId, position, oldStatusId = null) {
    try {
      const payload = {
        status_id: statusId,
        position: position,
        old_status_id: oldStatusId
      };
      
      console.log('Envoi de la requête:', {
        url: `${API_URL}/tasks/${taskId}/position`,
        payload: payload
      });
      
      const response = await api.put(`/tasks/${taskId}/position`, payload);
      return response.data;
    } catch (error) {
      console.error('Erreur mise à jour position tâche:', error);
      console.error('Response data:', error.response?.data);
      console.error('Response status:', error.response?.status);
      throw error;
    }
  }
};

export default taskPositionService;
