import api from '../../../../api/config';

const employeeTerritoriesService = {
  // Obtener todos los territorios de empleado
  async getAll() {
    const { data } = await api.get('/api/v1/employeeterritory/listar');
    return data.data || [];
  },

  // Obtener territorio de empleado por ID
  async getById(id) {
    const { data } = await api.get(`/api/v1/employeeterritory/buscarid/${id}`);
    return data.data;
  },

  // Crear nuevo territorio de empleado
  async create(employeeTerritory) {
    const { data } = await api.post('/api/v1/employeeterritory/guardar', employeeTerritory);
    return data;
  },

  // Actualizar territorio de empleado
  async update(id, employeeTerritory) {
    const { data } = await api.patch(`/api/v1/employeeterritory/actualizar/${id}`, employeeTerritory);
    return data;
  },

  // Eliminar territorio de empleado
  async delete(id) {
    const { data } = await api.delete(`/api/v1/employeeterritory/eliminar/${id}`);
    return data;
  },
};

export default employeeTerritoriesService;
