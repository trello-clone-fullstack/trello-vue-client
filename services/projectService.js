import { default as api } from './api.js';

export const getProjects = async () => {
    const timestamp = Date.now();
    const response = await api.get(`/projects?t=${timestamp}`);
    return response;
};

export const createProject = async (projectData) => {
    const response = await api.post('/projects', projectData);
    return response;
};

export const updateProject = async (projectId, projectData) => {
    const response = await api.put(`/projects/${projectId}`, projectData);
    return response;
};

export const deleteProject = async (projectId) => {
    const response = await api.delete(`/projects/${projectId}`);
    return response;
};