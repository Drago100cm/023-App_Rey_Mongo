import React, { useState, useEffect } from 'react';
import Modal from '../../../product/components/Modal';
import productsNorthwindService from '../service/productsNorthwindService';
import categoriesService from '../../categories/service/categoriesService';
import suppliersService from '../../suppliers/service/suppliersService';

const ProductForm = ({ open, product, onClose, onSaved }) => {

  const [formData, setFormData] = useState({
    ProductName: '',
    SupplierID: '',
    CategoryID: '',
    QuantityPerUnit: '',
    UnitPrice: '',
    UnitsInStock: '',
    UnitsOnOrder: '',
    ReorderLevel: '',
    Discontinued: false
  });

  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar categorías y proveedores
  useEffect(() => {
    const loadData = async () => {
      try {
        const cat = await categoriesService.getAll();
        const sup = await suppliersService.getAll();

        setCategories(cat);
        setSuppliers(sup);

      } catch (err) {
        console.error("Error cargando datos:", err);
      }
    };

    loadData();
  }, []);

  // Cargar datos cuando se edita
  useEffect(() => {
    if (product) {
      setFormData({
        ProductName: product.ProductName || '',
        SupplierID: product.SupplierID || '',
        CategoryID: product.CategoryID || '',
        QuantityPerUnit: product.QuantityPerUnit || '',
        UnitPrice: product.UnitPrice || '',
        UnitsInStock: product.UnitsInStock || '',
        UnitsOnOrder: product.UnitsOnOrder || '',
        ReorderLevel: product.ReorderLevel || '',
        Discontinued: product.Discontinued || false
      });
    } else {
      setFormData({
        ProductName: '',
        SupplierID: '',
        CategoryID: '',
        QuantityPerUnit: '',
        UnitPrice: '',
        UnitsInStock: '',
        UnitsOnOrder: '',
        ReorderLevel: '',
        Discontinued: false
      });
    }
  }, [product, open]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async () => {

    setLoading(true);
    setError(null);

    try {

      const dataToSend = {
        ProductName: formData.ProductName,
        UnitPrice: parseFloat(formData.UnitPrice) || 0,
        UnitsInStock: parseInt(formData.UnitsInStock) || 0,
        UnitsOnOrder: parseInt(formData.UnitsOnOrder) || 0,
        ReorderLevel: parseInt(formData.ReorderLevel) || 0,
        QuantityPerUnit: formData.QuantityPerUnit,
        Discontinued: formData.Discontinued
      };

      // Solo agregar referencias si tienen valor
      if (formData.SupplierID && formData.SupplierID.trim() !== '') {
        dataToSend.SupplierID = formData.SupplierID;
      }

      if (formData.CategoryID && formData.CategoryID.trim() !== '') {
        dataToSend.CategoryID = formData.CategoryID;
      }

      if (product) {

        await productsNorthwindService.update(product._id, dataToSend);

      } else {

        await productsNorthwindService.create(dataToSend);

      }

      onSaved && onSaved();
      onClose();

    } catch (err) {

      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Error al guardar el producto';

      setError(errorMsg);

      console.error('Error detallado:', err.response?.data || err);

    } finally {

      setLoading(false);

    }
  };

  return (

    <Modal
      open={open}
      title={product ? "Editar Producto" : "Nuevo Producto"}
      onClose={onClose}
      showCancel={true}
      confirmText={loading ? "Guardando..." : "Guardar"}
      onConfirm={handleSubmit}
    >

      <form>

        <div style={{ marginBottom: '1rem' }}>
          <label>
            Nombre del Producto:
            <input
              type="text"
              name="ProductName"
              value={formData.ProductName}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
          marginBottom: '1rem'
        }}>

          <label>
            Proveedor:
            <select
              name="SupplierID"
              value={formData.SupplierID}
              onChange={handleChange}
            >
              <option value="">Seleccionar proveedor</option>

              {suppliers.map(supplier => (
                <option
                  key={supplier._id}
                  value={supplier._id}
                >
                  {supplier.CompanyName}
                </option>
              ))}

            </select>
          </label>

          <label>
            Categoría:
            <select
              name="CategoryID"
              value={formData.CategoryID}
              onChange={handleChange}
            >
              <option value="">Seleccionar categoría</option>

              {categories.map(category => (
                <option
                  key={category._id}
                  value={category._id}
                >
                  {category.CategoryName}
                </option>
              ))}

            </select>
          </label>

        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>
            Cantidad por Unidad:
            <input
              type="text"
              name="QuantityPerUnit"
              value={formData.QuantityPerUnit}
              onChange={handleChange}
            />
          </label>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '1rem',
          marginBottom: '1rem'
        }}>

          <label>
            Precio Unitario:
            <input
              type="number"
              name="UnitPrice"
              value={formData.UnitPrice}
              onChange={handleChange}
              step="0.01"
              min="0"
            />
          </label>

          <label>
            Unidades en Stock:
            <input
              type="number"
              name="UnitsInStock"
              value={formData.UnitsInStock}
              onChange={handleChange}
              min="0"
            />
          </label>

          <label>
            Unidades en Orden:
            <input
              type="number"
              name="UnitsOnOrder"
              value={formData.UnitsOnOrder}
              onChange={handleChange}
              min="0"
            />
          </label>

        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
          marginBottom: '1rem'
        }}>

          <label>
            Nivel de Reorden:
            <input
              type="number"
              name="ReorderLevel"
              value={formData.ReorderLevel}
              onChange={handleChange}
              min="0"
            />
          </label>

          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <input
              type="checkbox"
              name="Discontinued"
              checked={formData.Discontinued}
              onChange={handleChange}
            />
            Discontinuado
          </label>

        </div>

        {error && (
          <div style={{ color: 'red', marginBottom: '1rem' }}>
            {error}
          </div>
        )}

      </form>

    </Modal>
  );
};

export default ProductForm;