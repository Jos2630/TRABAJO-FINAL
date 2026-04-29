import api from '../api/axios.config';

export const proyectoService = {
  getAll: async (): Promise<any[]> => {
    const response = await api.get('/proyectos');
    return response.data;
  },
  create: async (data: any): Promise<any> => {
    console.log('Enviando a POST /proyectos:', data); // VER EL PAYLOAD
    const response = await api.post('/proyectos', data);
    console.log('Respuesta del servidor:', response.data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/proyectos/${id}`);
  },
};