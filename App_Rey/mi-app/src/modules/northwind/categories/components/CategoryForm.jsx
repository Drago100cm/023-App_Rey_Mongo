import React, { useState, useEffect } from 'react';
import Modal from '../../../product/components/Modal';
import categoriesService from '../service/categoriesService';

const CategoryForm = ({ open, category, onClose, onSaved }) => {
  const [formData, setFormData] = useState({
    CategoryID: '',
    CategoryName: '',
    Description: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (category) {
      setFormData({
        CategoryID: category.CategoryID || '',
        CategoryName: category.CategoryName || '',
        Description: category.Description || ''
      });
    } else {
      setFormData({
        CategoryID: '',
        CategoryName: '',
        Description: ''
      });
    }
  }, [category, open]);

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
      if (category) {
        // Editar - usar _id de MongoDB
        const dataToSend = {
          CategoryName: formData.CategoryName,
          Description: formData.Description
        };
        await categoriesService.update(category._id, dataToSend);
      } else {
        // Crear - enviar todos los campos
        const dataToSend = {
          ...formData,
          CategoryID: parseInt(formData.CategoryID)
        };
        await categoriesService.create(dataToSend);
      }

      onSaved && onSaved();
      onClose();
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message || 'Error al guardar la categoría';
      setError(errorMsg);
      console.error('Error detallado:', err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title={category ? "Editar Categoría" : "Nueva Categoría"}
      onClose={onClose}
      showCancel={true}
      confirmText={loading ? "Guardando..." : "Guardar"}
      onConfirm={handleSubmit}
    >
      <form>
        <div style={{ marginBottom: '1rem' }}>
          <label>
            ID de Categoría:
            <input
              type="number"
              name="CategoryID"
              value={formData.CategoryID}
              onChange={handleChange}
              required
              disabled={!!category}
            />
          </label>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>
            Nombre de Categoría:
            <input
              type="text"
              name="CategoryName"
              value={formData.CategoryName}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>
            Descripción:
            <textarea
              name="Description"
              value={formData.Description}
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

export default CategoryForm;
