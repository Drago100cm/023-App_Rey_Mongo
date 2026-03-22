import api from '../../../../api/config';

const orderDetailsService = {
  // Obtener todos los detalles de orden
  async getAll() {
    const { data } = await api.get('/api/v1/orderdetail/listar');
    return data.data || [];
  },

  // Obtener detalle de orden por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/orderdetail/buscarid/${id}`);
    return data.data;
  },

  // Crear nuevo detalle de orden
  async create(orderDetail) {
    const { data } = await api.post('/api/v1/orderdetail/guardar', orderDetail);
    return data;
  },

  // Actualizar detalle de orden
  async update(id, orderDetail) {
    const { data } = await api.patch(`/api/v1/orderdetail/actualizar/${id}`, orderDetail);
    return data;
  },

  // Eliminar detalle de orden
  async delete(id) {
    const { data } = await api.delete(`/api/v1/orderdetail/eliminar/${id}`);
    return data;
  },
};

export default orderDetailsService;
