import api from '../../../../api/config';

const employeesService = {
  // Obtener todos los empleados
  async getAll() {
    const { data } = await api.get('/api/v1/employee/listar');
    return data.data || [];
  },

  // Crear nuevo empleado
  async create(employee) {
    const { data } = await api.post('/api/v1/employee/guardar', employee);
    return data;
  },

  // Actualizar empleado
  async update(id, employee) {
    const { data } = await api.patch(`/api/v1/employee/actualizar/${id}`, employee);
    return data;
  },

  // Eliminar empleado
  async delete(id) {
    const { data } = await api.delete(`/api/v1/employee/eliminar/${id}`);
    return data;
  },
};

export default employeesService;
