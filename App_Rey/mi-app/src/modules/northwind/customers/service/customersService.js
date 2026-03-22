import api from '../../../../api/config';

const customersService = {
  // Obtener todos los clientes
  async getAll() {
    const { data } = await api.get('/api/v1/customer/listar');
    return data.data || [];
  },

  // Obtener cliente por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/customer/buscarid/${id}`);
    return data.data;
  },

  // Crear nuevo cliente
  async create(customer) {
    const { data } = await api.post('/api/v1/customer/guardar', customer);
    return data;
  },

  // Actualizar cliente
  async update(id, customer) {
    const { data } = await api.patch(`/api/v1/customer/actualizar/${id}`, customer);
    return data;
  },

  // Eliminar cliente
  async delete(id) {
    const { data } = await api.delete(`/api/v1/customer/eliminar/${id}`);
    return data;
  },
};

export default customersService;
