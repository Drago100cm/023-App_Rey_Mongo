import React, { useState, useEffect } from 'react';
import shippersService from '../service/shippersService';
import ShipperFormModal from '../components/ShipperFormModal';
import Modal from '../../../product/components/Modal';
import './shippersStyle.css';

const ShippersPage = () => {
  const [shippers, setShippers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedShipper, setSelectedShipper] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [shipperToDelete, setShipperToDelete] = useState(null);

  useEffect(() => {
    loadShippers();
  }, []);

  const loadShippers = async () => {
    try {
      setLoading(true);
      const data = await shippersService.getAll();
      setShippers(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los transportistas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedShipper(null);
    setShowForm(true);
  };

  const handleEdit = (shipper) => {
    setSelectedShipper(shipper);
    setShowForm(true);
  };

  const handleDelete = (shipper) => {
    setShipperToDelete(shipper);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!shipperToDelete) return;
    try {
      await shippersService.delete(shipperToDelete.ShipperID);
      loadShippers();
      setShowDeleteModal(false);
      setShipperToDelete(null);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || 'Error al eliminar el transportista';
      setError(errorMsg);
      console.error('Error detallado:', err.response?.data || err);
    }
  };

  const handleSaved = () => {
    loadShippers();
  };

  const filteredShippers = shippers.filter(shipper =>
    shipper.CompanyName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="shippers-page">
      <div className="shippers-header">
        <h1>Transportistas - Northwind</h1>
        <div className="shippers-actions">
          <input
            type="text"
            placeholder="Buscar transportistas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="btn primary" onClick={handleCreate}>Nuevo Transportista</button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Cargando transportistas...</div>
      ) : (
        <div className="shippers-table">
          <table>
            <thead>
              <tr>
                <th>ID Transportista</th>
                <th>Empresa</th>
                <th>Teléfono</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredShippers.map(shipper => (
                <tr key={shipper.ShipperID}>
                  <td>{shipper.ShipperID}</td>
                  <td>{shipper.CompanyName}</td>
                  <td>{shipper.Phone}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn secondary" onClick={() => handleEdit(shipper)}>Editar</button>
                      <button className="btn danger" onClick={() => handleDelete(shipper)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredShippers.length === 0 && (
            <div className="no-data">No se encontraron transportistas</div>
          )}
        </div>
      )}

      {/* Modal para crear/editar */}
      <ShipperFormModal
        open={showForm}
        shipper={selectedShipper}
        onClose={() => setShowForm(false)}
        onSaved={handleSaved}
      />

      {/* Modal de confirmación de eliminación */}
      <Modal
        open={showDeleteModal}
        title="Confirmar Eliminación"
        onClose={() => setShowDeleteModal(false)}
        showCancel={true}
        confirmText="Eliminar"
        onConfirm={confirmDelete}
      >
        <p>¿Estás seguro de que quieres eliminar al transportista "{shipperToDelete?.CompanyName}"?</p>
        <p>Esta acción no se puede deshacer.</p>
      </Modal>
    </div>
  );
};

export default ShippersPage;