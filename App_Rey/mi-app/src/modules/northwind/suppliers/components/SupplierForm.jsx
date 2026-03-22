import React, { useState, useEffect } from 'react';
import Modal from '../../../product/components/Modal';
import suppliersService from '../service/suppliersService';

const SupplierForm = ({ open, supplier, onClose, onSaved }) => {
  const [formData, setFormData] = useState({
    CompanyName: '',
    ContactName: '',
    ContactTitle: '',
    Address: '',
    City: '',
    Region: '',
    PostalCode: '',
    Country: '',
    Phone: '',
    Fax: '',
    HomePage: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (supplier) {
      setFormData({
        CompanyName: supplier.CompanyName || '',
        ContactName: supplier.ContactName || '',
        ContactTitle: supplier.ContactTitle || '',
        Address: supplier.Address || '',
        City: supplier.City || '',
        Region: supplier.Region || '',
        PostalCode: supplier.PostalCode || '',
        Country: supplier.Country || '',
        Phone: supplier.Phone || '',
        Fax: supplier.Fax || '',
        HomePage: supplier.HomePage || ''
      });
    } else {
      setFormData({
        CompanyName: '',
        ContactName: '',
        ContactTitle: '',
        Address: '',
        City: '',
        Region: '',
        PostalCode: '',
        Country: '',
        Phone: '',
        Fax: '',
        HomePage: ''
      });
    }
  }, [supplier, open]);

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
      if (supplier) {
        // Editar - usar _id de MongoDB
        await suppliersService.update(supplier._id, formData);
      } else {
        // Crear
        await suppliersService.create(formData);
      }

      onSaved && onSaved();
      onClose();
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message || 'Error al guardar el proveedor';
      setError(errorMsg);
      console.error('Error detallado:', err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title={supplier ? "Editar Proveedor" : "Nuevo Proveedor"}
      onClose={onClose}
      showCancel={true}
      confirmText={loading ? "Guardando..." : "Guardar"}
      onConfirm={handleSubmit}
    >
      <form>
        <div style={{ marginBottom: '1rem' }}>
          <label>
            Nombre de Empresa:
            <input
              type="text"
              name="CompanyName"
              value={formData.CompanyName}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <label>
            Nombre de Contacto:
            <input
              type="text"
              name="ContactName"
              value={formData.ContactName}
              onChange={handleChange}
            />
          </label>
          <label>
            Título de Contacto:
            <input
              type="text"
              name="ContactTitle"
              value={formData.ContactTitle}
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
        <div style={{ marginBottom: '1rem' }}>
          <label>
            País:
            <input
              type="text"
              name="Country"
              value={formData.Country}
              onChange={handleChange}
            />
          </label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <label>
            Teléfono:
            <input
              type="text"
              name="Phone"
              value={formData.Phone}
              onChange={handleChange}
            />
          </label>
          <label>
            Fax:
            <input
              type="text"
              name="Fax"
              value={formData.Fax}
              onChange={handleChange}
            />
          </label>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>
            Página Web:
            <input
              type="url"
              name="HomePage"
              value={formData.HomePage}
              onChange={handleChange}
            />
          </label>
        </div>
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
      </form>
    </Modal>
  );
};

export default SupplierForm;