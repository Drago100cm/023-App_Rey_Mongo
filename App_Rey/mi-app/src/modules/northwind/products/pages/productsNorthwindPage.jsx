import React, { useState, useEffect } from 'react';
import productsNorthwindService from '../service/productsNorthwindService';
import ProductForm from '../components/ProductForm';
import Modal from '../../../product/components/Modal';
import './productsNorthwindStyle.css';

const ProductsNorthwindPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productsNorthwindService.getAll();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los productos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedProduct(null);
    setShowForm(true);
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setShowForm(true);
  };

  const handleDelete = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    try {
      await productsNorthwindService.delete(productToDelete._id);
      loadProducts();
      setShowDeleteModal(false);
      setProductToDelete(null);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message || 'Error al eliminar el producto';
      setError(errorMsg);
      console.error('Error detallado:', err.response?.data || err);
    }
  };

  const handleSaved = () => {
    loadProducts();
  };

  const filteredProducts = products.filter(product =>
    product.ProductName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="products-northwind-page">
      <div className="products-header">
        <h1>Productos Northwind</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="btn primary" onClick={handleCreate}>Nuevo Producto</button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Cargando productos...</div>
      ) : (
        <div className="products-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Proveedor</th>
                <th>Precio Unitario</th>
                <th>Stock</th>
                <th>En Orden</th>
                <th>Descontinuado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product._id}>
                  <td>{product.ProductID}</td>
                  <td>{product.ProductName}</td>
                  <td>{typeof product.CategoryID === 'object' ? product.CategoryID?.CategoryName : product.CategoryID}</td>
                  <td>{typeof product.SupplierID === 'object' ? product.SupplierID?.CompanyName : product.SupplierID}</td>
                  <td>${product.UnitPrice?.toFixed(2)}</td>
                  <td>{product.UnitsInStock}</td>
                  <td>{product.UnitsOnOrder}</td>
                  <td>{product.Discontinued ? 'Sí' : 'No'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn secondary" onClick={() => handleEdit(product)}>Editar</button>
                      <button className="btn danger" onClick={() => handleDelete(product)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
            <div className="no-data">No se encontraron productos</div>
          )}
        </div>
      )}
      
      <ProductForm
        open={showForm}
        product={selectedProduct}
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
        <p>¿Estás seguro de que quieres eliminar el producto "{productToDelete?.ProductName}"?</p>
        <p>Esta acción no se puede deshacer.</p>
      </Modal>
    </div>
  );
};

export default ProductsNorthwindPage;
