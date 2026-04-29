import api from '../api/axios.config';

export const tareaService = {
  getAll: async (filtros?: { proyectoId?: number; estado?: string }): Promise<any[]> => {
    const params = new URLSearchParams();
    if (filtros?.proyectoId) params.append('proyectoId', String(filtros.proyectoId));
    if (filtros?.estado) params.append('estado', filtros.estado);
    const response = await api.get('/tareas', { params });
    return response.data;
  },
  create: async (data: any): Promise<any> => {
    const response = await api.post('/tareas', data);
    return response.data;
  },
  update: async (id: number, data: any): Promise<any> => {
    const response = await api.put(`/tareas/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/tareas/${id}`);
  },
};