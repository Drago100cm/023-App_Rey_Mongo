import api from '../../../../api/config';

const ordersService = {
  // Obtener todas las órdenes
  async getAll() {
    const { data } = await api.get('/api/v1/order/listar');
    return data.data || [];
  },

  // Obtener orden por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/order/buscarid/${id}`);
    return data.data;
  },

  // Crear nueva orden
  async create(order) {
    const { data } = await api.post('/api/v1/order/guardar', order);
    return data;
  },

  // Actualizar orden
  async update(id, order) {
    const { data } = await api.patch(`/api/v1/order/actualizar/${id}`, order);
    return data;
  },

  // Eliminar orden
  async delete(id) {
    const { data } = await api.delete(`/api/v1/order/eliminar/${id}`);
    return data;
  },
};

export default ordersService;
