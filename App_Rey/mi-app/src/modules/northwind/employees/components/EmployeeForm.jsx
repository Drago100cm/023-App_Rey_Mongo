import React, { useState, useEffect } from 'react';
import Modal from '../../../product/components/Modal';
import employeesService from '../service/employeesService';

const EmployeeForm = ({ open, employee, onClose, onSaved }) => {
  const [formData, setFormData] = useState({
    LastName: '',
    FirstName: '',
    Title: '',
    TitleOfCourtesy: '',
    BirthDate: '',
    HireDate: '',
    Address: '',
    City: '',
    Region: '',
    PostalCode: '',
    Country: '',
    HomePhone: '',
    Extension: '',
    Notes: '',
    ReportsTo: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (employee) {
      setFormData({
        LastName: employee.LastName || '',
        FirstName: employee.FirstName || '',
        Title: employee.Title || '',
        TitleOfCourtesy: employee.TitleOfCourtesy || '',
        BirthDate: employee.BirthDate ? new Date(employee.BirthDate).toISOString().split('T')[0] : '',
        HireDate: employee.HireDate ? new Date(employee.HireDate).toISOString().split('T')[0] : '',
        Address: employee.Address || '',
        City: employee.City || '',
        Region: employee.Region || '',
        PostalCode: employee.PostalCode || '',
        Country: employee.Country || '',
        HomePhone: employee.HomePhone || '',
        Extension: employee.Extension || '',
        Notes: employee.Notes || '',
        ReportsTo: employee.ReportsTo ? String(employee.ReportsTo) : ''
      });
    } else {
      setFormData({
        LastName: '',
        FirstName: '',
        Title: '',
        TitleOfCourtesy: '',
        BirthDate: '',
        HireDate: '',
        Address: '',
        City: '',
        Region: '',
        PostalCode: '',
        Country: '',
        HomePhone: '',
        Extension: '',
        Notes: '',
        ReportsTo: ''
      });
    }
  }, [employee, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    try {
      // Preparar datos para envío
      const dataToSend = {
        LastName: formData.LastName,
        FirstName: formData.FirstName,
        Title: formData.Title,
        TitleOfCourtesy: formData.TitleOfCourtesy,
        BirthDate: formData.BirthDate || null,
        HireDate: formData.HireDate || null,
        Address: formData.Address,
        City: formData.City,
        Region: formData.Region,
        PostalCode: formData.PostalCode,
        Country: formData.Country,
        HomePhone: formData.HomePhone,
        Extension: formData.Extension,
        Notes: formData.Notes
      };

      // Solo enviar ReportsTo si tiene un valor válido y es una string no vacía
      if (formData.ReportsTo && typeof formData.ReportsTo === 'string' && formData.ReportsTo.trim() !== '') {
        dataToSend.ReportsTo = formData.ReportsTo;
      }

      if (employee) {
        // Editar
        await employeesService.update(employee._id, dataToSend);
      } else {
        // Crear - no enviar EmployeeID ya que se eliminó del backend
        await employeesService.create(dataToSend);
      }

      onSaved && onSaved();
      onClose();
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message || 'Error al guardar el empleado';
      setError(errorMsg);
      console.error('Error detallado:', err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title={employee ? "Editar Empleado" : "Nuevo Empleado"}
      onClose={onClose}
      showCancel={true}
      confirmText={loading ? "Guardando..." : "Guardar"}
      onConfirm={handleSubmit}
    >
      <form>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <label>
            Apellido:
            <input
              type="text"
              name="LastName"
              value={formData.LastName}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Nombre:
            <input
              type="text"
              name="FirstName"
              value={formData.FirstName}
              onChange={handleChange}
              required
            />
          </label>

        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <label>
            Título:
            <input
              type="text"
              name="Title"
              value={formData.Title}
              onChange={handleChange}
            />
          </label>
          <label>
            Tratamiento:
            <input
              type="text"
              name="TitleOfCourtesy"
              value={formData.TitleOfCourtesy}
              onChange={handleChange}
            />
          </label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <label>
            Fecha de Nacimiento:
            <input
              type="date"
              name="BirthDate"
              value={formData.BirthDate}
              onChange={handleChange}
            />
          </label>
          <label>
            Fecha de Contratación:
            <input
              type="date"
              name="HireDate"
              value={formData.HireDate}
              onChange={handleChange}
            />
          </label>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>
            Dirección:
            <input
              type="text"
              name="Address"
              value={formData.Address}
              onChange={handleChange}
            />
          </label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <label>
            Ciudad:
            <input
              type="text"
              name="City"
              value={formData.City}
              onChange={handleChange}
            />
          </label>
          <label>
            Región:
            <input
              type="text"
              name="Region"
              value={formData.Region}
              onChange={handleChange}
            />
          </label>
          <label>
            Código Postal:
            <input
              type="text"
              name="PostalCode"
              value={formData.PostalCode}
              onChange={handleChange}
            />
          </label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <label>
            País:
            <input
              type="text"
              name="Country"
              value={formData.Country}
              onChange={handleChange}
            />
          </label>
          <label>
            Teléfono:
            <input
              type="text"
              name="HomePhone"
              value={formData.HomePhone}
              onChange={handleChange}
            />
          </label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <label>
            Extensión:
            <input
              type="text"
              name="Extension"
              value={formData.Extension}
              onChange={handleChange}
            />
          </label>
          <label>
            Reporta a:
            <input
              type="number"
              name="ReportsTo"
              value={formData.ReportsTo}
              onChange={handleChange}
            />
          </label>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>
            Notas:
            <textarea
              name="Notes"
              value={formData.Notes}
              onChange={handleChange}
              rows={3}
            />
          </label>
        </div>
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
      </form>
    </Modal>
  );
};

export default EmployeeForm;