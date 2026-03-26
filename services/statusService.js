import api from './api.js';

export const getStatuses = async () => {
    const response = await api.get('/statuses');
    return response;
};

// Vérifier si une couleur est déjà utilisée par l'utilisateur
export const isColorUsed = async (color, currentStatusId = null) => {
    try {
        const response = await getStatuses();
        // StatusResource::collection() retourne directement un tableau
        const statuses = response.data || [];
        
        console.log('Statuts disponibles:', statuses);
        console.log('Couleur à vérifier:', color);
        console.log('ID actuel à ignorer:', currentStatusId);
        
        const foundDuplicate = statuses.some(status => {
            const isDuplicate = status.color === color && status.id !== currentStatusId;
            if (isDuplicate) {
                console.log('Couleur trouvée sur statut:', status);
            }
            return isDuplicate;
        });
        
        console.log('Résultat validation:', foundDuplicate ? 'COULEUR DÉJÀ UTILISÉE' : 'Couleur disponible');
        return foundDuplicate;
    } catch (error) {
        console.error('Erreur vérification couleur:', error);
        return false;
    }
};


export const createStatus = async (statusData) => {
    const response = await api.post('/statuses', {
        status_name: statusData.status_name || statusData.name,
        color: statusData.color
    });
    return response;
};

export const updateStatus = async (statusId, statusData) => {
    // Vérifier si la couleur est déjà utilisée avant l'envoi
    if (statusData.color) {
        const isUsed = await isColorUsed(statusData.color, statusId);
        if (isUsed) {
            throw new Error('Cette couleur est déjà utilisée par un autre statut');
        }
    }
    
    const response = await api.put(`/statuses/${statusId}`, {
        status_name: statusData.status_name || statusData.name,
        color: statusData.color
    });
    return response;
};

export const deleteStatus = async (statusId) => {
    const response = await api.delete(`/statuses/${statusId}`);
    return response;
};