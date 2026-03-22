import api from '../../../../api/config';

const suppliersService = {
  // Obtener todos los proveedores
  async getAll() {
    const { data } = await api.get('/api/v1/supplier/listar');
    return data.data || [];
  },

  // Obtener proveedor por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/supplier/buscarid/${id}`);
    return data.data;
  },

  // Crear nuevo proveedor
  async create(supplier) {
    const { data } = await api.post('/api/v1/supplier/guardar', supplier);
    return data;
  },

  // Actualizar proveedor
  async update(id, supplier) {
    const { data } = await api.patch(`/api/v1/supplier/actualizar/${id}`, supplier);
    return data;
  },

  // Eliminar proveedor
  async delete(id) {
    const { data } = await api.delete(`/api/v1/supplier/eliminar/${id}`);
    return data;
  },
};

export default suppliersService;
