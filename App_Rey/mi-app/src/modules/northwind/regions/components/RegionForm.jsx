import React, { useState, useEffect } from 'react';
import Modal from '../../../product/components/Modal';
import regionsService from '../service/regionsService';

const RegionForm = ({ open, region, onClose, onSaved }) => {
  const [formData, setFormData] = useState({
    RegionDescription: '',
    RegionName: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (region) {
      setFormData({
        RegionDescription: region.RegionDescription || '',
        RegionName: region.RegionName || ''
      });
    } else {
      setFormData({
        RegionDescription: '',
        RegionName: ''
      });
    }
  }, [region, open]);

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
      if (region) {
        // Editar - usar _id de MongoDB
        await regionsService.update(region._id, formData);
      } else {
        // Crear
        await regionsService.create(formData);
      }

      onSaved && onSaved();
      onClose();
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message || 'Error al guardar la región';
      setError(errorMsg);
      console.error('Error detallado:', err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title={region ? "Editar Región" : "Nueva Región"}
      onClose={onClose}
      showCancel={true}
      confirmText={loading ? "Guardando..." : "Guardar"}
      onConfirm={handleSubmit}
    >
      <form>
        <div style={{ marginBottom: '1rem' }}>
          <label>
            Nombre de la Región:
            <input
              type="text"
              name="RegionName"
              value={formData.RegionName}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Descripción de la Región:
            <input
              type="text"
              name="RegionDescription"
              value={formData.RegionDescription}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
      </form>
    </Modal>
  );
};

export default RegionForm;