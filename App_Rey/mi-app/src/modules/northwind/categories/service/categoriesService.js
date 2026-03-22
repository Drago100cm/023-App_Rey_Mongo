import api from '../../../../api/config';

const categoriesService = {
  // Obtener todas las categorías
  async getAll() {
    const { data } = await api.get('/api/v1/category/listar');
    return data.data || [];
  },
  // Crear nueva categoría
  async create(category) {
    const { data } = await api.post('/api/v1/category/guardar', category);
    return data;
  },

  // Actualizar categoría
  async update(id, category) {
    const { data } = await api.patch(`/api/v1/category/actualizar/${id}`, category);
    return data;
  },

  // Eliminar categoría
  async delete(id) {
    const { data } = await api.delete(`/api/v1/category/eliminar/${id}`);
    return data;
  },
};

export default categoriesService;
