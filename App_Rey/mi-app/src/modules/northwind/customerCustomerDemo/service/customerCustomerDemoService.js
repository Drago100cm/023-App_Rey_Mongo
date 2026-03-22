import api from '../../../../api/config';

const customerCustomerDemoService = {
  // Obtener todos los registros de cliente-demografía
  async getAll() {
    const { data } = await api.get('/api/v1/customercustomerdemo/listar');
    return data.data || [];
  },

  // Obtener registro por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/customercustomerdemo/buscarid/${id}`);
    return data.data;
  },

  // Crear nuevo registro de cliente-demografía
  async create(record) {
    const { data } = await api.post('/api/v1/customercustomerdemo/guardar', record);
    return data;
  },

  // Actualizar registro de cliente-demografía
  async update(id, record) {
    const { data } = await api.patch(`/api/v1/customercustomerdemo/actualizar/${id}`, record);
    return data;
  },

  // Eliminar registro de cliente-demografía
  async delete(id) {
    const { data } = await api.delete(`/api/v1/customercustomerdemo/eliminar/${id}`);
    return data;
  },
};

export default customerCustomerDemoService;
