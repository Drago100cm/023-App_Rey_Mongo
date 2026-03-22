import api from '../../../../api/config';

const productsNorthwindService = {
  // Obtener todos los productos
  async getAll() {
    const { data } = await api.get('/api/v1/product/listar');
    return data.data || [];
  },

  // Obtener producto por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/product/buscarid/${id}`);
    return data.data;
  },

  // Crear nuevo producto
  async create(product) {
    const { data } = await api.post('/api/v1/product/guardar', product);
    return data;
  },

  // Actualizar producto
  async update(id, product) {
    const { data } = await api.patch(`/api/v1/product/actualizar/${id}`, product);
    return data;
  },

  // Eliminar producto
  async delete(id) {
    const { data } = await api.delete(`/api/v1/product/eliminar/${id}`);
    return data;
  },
};

export default productsNorthwindService;
