import React, { useState, useEffect } from 'react';
import employeesService from '../service/employeesService';
import EmployeeForm from '../components/EmployeeForm';
import Modal from '../../../product/components/Modal';
import './employeesStyle.css';

const EmployeesPage = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeesService.getAll();
      setEmployees(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los empleados');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedEmployee(null);
    setShowForm(true);
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setShowForm(true);
  };

  const handleDelete = (employee) => {
    setEmployeeToDelete(employee);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!employeeToDelete) return;
    try {
      await employeesService.delete(employeeToDelete._id);
      loadEmployees();
      setShowDeleteModal(false);
      setEmployeeToDelete(null);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message || 'Error al eliminar el empleado';
      setError(errorMsg);
      console.error('Error detallado:', err.response?.data || err);
    }
  };

  const handleSaved = () => {
    loadEmployees();
  };

  const filteredEmployees = employees.filter(employee =>
    employee.FirstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.LastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.Title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.City?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="employees-page">
      <div className="employees-header">
        <h1>Empleados - Northwind</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Buscar empleados..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="btn primary" onClick={handleCreate}>Nuevo Empleado</button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Cargando empleados...</div>
      ) : (
        <div className="employees-table">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Título</th>
                <th>Fecha Nacimiento</th>
                <th>Fecha Contratación</th>
                <th>Ciudad</th>
                <th>País</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map(employee => (
                <tr key={employee._id}>
                  <td>{employee.FirstName}</td>
                  <td>{employee.LastName}</td>
                  <td>{employee.Title}</td>
                  <td>{formatDate(employee.BirthDate)}</td>
                  <td>{formatDate(employee.HireDate)}</td>
                  <td>{employee.City}</td>
                  <td>{employee.Country}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn secondary" onClick={() => handleEdit(employee)}>Editar</button>
                      <button className="btn danger" onClick={() => handleDelete(employee)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredEmployees.length === 0 && (
            <div className="no-data">No se encontraron empleados</div>
          )}
        </div>
      )}
      
      <EmployeeForm
        open={showForm}
        employee={selectedEmployee}
        onClose={() => setShowForm(false)}
        onSaved={handleSaved}
      />
      
      <Modal
        open={showDeleteModal}
        title="Confirmar Eliminación"
        onClose={() => setShowDeleteModal(false)}
        showCancel={true}
        confirmText="Eliminar"
        onConfirm={confirmDelete}
      >
        <p>¿Estás seguro de que quieres eliminar al empleado "{employeeToDelete?.FirstName} {employeeToDelete?.LastName}"?</p>
        <p>Esta acción no se puede deshacer.</p>
      </Modal>
    </div>
  );
};

export default EmployeesPage;
