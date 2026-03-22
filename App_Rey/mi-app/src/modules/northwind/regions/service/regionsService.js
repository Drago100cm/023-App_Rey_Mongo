import api from '../../../../api/config';

const regionsService = {
  // Obtener todas las regiones
  async getAll() {
    const { data } = await api.get('/api/v1/region/listar');
    return data.data || [];
  },

  // Obtener región por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/region/buscarid/${id}`);
    return data.data;
  },

  // Crear nueva región
  async create(region) {
    const { data } = await api.post('/api/v1/region/guardar', region);
    return data;
  },

  // Actualizar región
  async update(id, region) {
    const { data } = await api.patch(`/api/v1/region/actualizar/${id}`, region);
    return data;
  },

  // Eliminar región
  async delete(id) {
    const { data } = await api.delete(`/api/v1/region/eliminar/${id}`);
    return data;
  },
};

export default regionsService;
