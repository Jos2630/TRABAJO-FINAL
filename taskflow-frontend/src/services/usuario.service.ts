import api from '../api/axios.config';

export const usuarioService = {
  getAll: async (): Promise<any[]> => {
    const response = await api.get('/usuarios');
    return response.data;
  },
  create: async (data: any): Promise<any> => {
    const response = await api.post('/usuarios', data);
    return response.data;
  },
  update: async (id: number, data: any): Promise<any> => {
    const response = await api.put(`/usuarios/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/usuarios/${id}`);
  },
};