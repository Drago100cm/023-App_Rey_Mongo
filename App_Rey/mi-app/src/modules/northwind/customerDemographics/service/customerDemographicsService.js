import api from '../../../../api/config';

const customerDemographicsService = {
  // Obtener todas las demografías de clientes
  async getAll() {
    const { data } = await api.get('/api/v1/customerdemographics/listar');
    return data.data || [];
  },

  // Obtener demografía de cliente por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/customerdemographics/buscarid/${id}`);
    return data.data;
  },

  // Crear nueva demografía de cliente
  async create(demographic) {
    const { data } = await api.post('/api/v1/customerdemographics/guardar', demographic);
    return data;
  },

  // Actualizar demografía de cliente
  async update(id, demographic) {
    const { data } = await api.patch(`/api/v1/customerdemographics/actualizar/${id}`, demographic);
    return data;
  },

  // Eliminar demografía de cliente
  async delete(id) {
    const { data } = await api.delete(`/api/v1/customerdemographics/eliminar/${id}`);
    return data;
  },
};

export default customerDemographicsService;
