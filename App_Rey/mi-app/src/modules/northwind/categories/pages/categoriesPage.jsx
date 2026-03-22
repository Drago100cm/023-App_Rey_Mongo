import React, { useState, useEffect } from 'react';
import categoriesService from '../service/categoriesService';
import CategoryForm from '../components/CategoryForm';
import Modal from '../../../product/components/Modal';
import './categoriesStyle.css';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await categoriesService.getAll();
      setCategories(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las categorías');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedCategory(null);
    setShowForm(true);
  };

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setShowForm(true);
  };

  const handleDelete = (category) => {
    setCategoryToDelete(category);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!categoryToDelete) return;
    try {
      await categoriesService.delete(categoryToDelete._id);
      loadCategories();
      setShowDeleteModal(false);
      setCategoryToDelete(null);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message || 'Error al eliminar la categoría';
      setError(errorMsg);
      console.error('Error detallado:', err.response?.data || err);
    }
  };

  const handleSaved = () => {
    loadCategories();
  };

  const filteredCategories = categories.filter(category =>
    category.CategoryName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="categories-page">
      <div className="categories-header">
        <h1>Categorías - Northwind</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Buscar categorías..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="btn primary" onClick={handleCreate}>Nueva Categoría</button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Cargando categorías...</div>
      ) : (
        <div className="categories-container">
          {filteredCategories.map(category => (
            <div key={category.CategoryID} className="category-card">
              <div className="category-id">ID: {category.CategoryID}</div>
              <h3>{category.CategoryName}</h3>
              <p>{category.Description}</p>
              <div className="category-actions">
                <button className="btn secondary" onClick={() => handleEdit(category)}>Editar</button>
                <button className="btn danger" onClick={() => handleDelete(category)}>Eliminar</button>
              </div>
            </div>
          ))}
          {filteredCategories.length === 0 && (
            <div className="no-data">No se encontraron categorías</div>
          )}
        </div>
      )}
      
      <CategoryForm
        open={showForm}
        category={selectedCategory}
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
        <p>¿Estás seguro de que quieres eliminar la categoría "{categoryToDelete?.CategoryName}"?</p>
        <p>Esta acción no se puede deshacer.</p>
      </Modal>
    </div>
  );
};

export default CategoriesPage;
