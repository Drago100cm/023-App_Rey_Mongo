import api from '../../../../api/config';

const shippersService = {
  // Obtener todos los transportistas
  async getAll() {
    const { data } = await api.get('/api/v1/shipper/listar');
    return data.data || [];
  },

  // Obtener transportista por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/shipper/buscarid/${id}`);
    return data.data;
  },

  // Crear nuevo transportista
  async create(shipper) {
    const { data } = await api.post('/api/v1/shipper/guardar', shipper);
    return data;
  },

  // Actualizar transportista
  async update(id, shipper) {
    const { data } = await api.patch(`/api/v1/shipper/actualizar/${id}`, shipper);
    return data;
  },

  // Eliminar transportista
  async delete(id) {
    const { data } = await api.delete(`/api/v1/shipper/eliminar/${id}`);
    return data;
  },
};

export default shippersService;
