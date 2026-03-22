import api from '../../../../api/config';

const territoriesService = {
  // Obtener todos los territorios
  async getAll() {
    const { data } = await api.get('/api/v1/territory/listar');
    return data.data || [];
  },

  // Obtener territorio por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/territory/buscarid/${id}`);
    return data.data;
  },

  // Crear nuevo territorio
  async create(territory) {
    const { data } = await api.post('/api/v1/territory/guardar', territory);
    return data;
  },

  // Actualizar territorio
  async update(id, territory) {
    const { data } = await api.patch(`/api/v1/territory/actualizar/${id}`, territory);
    return data;
  },

  // Eliminar territorio
  async delete(id) {
    const { data } = await api.delete(`/api/v1/territory/eliminar/${id}`);
    return data;
  },
};

export default territoriesService;
