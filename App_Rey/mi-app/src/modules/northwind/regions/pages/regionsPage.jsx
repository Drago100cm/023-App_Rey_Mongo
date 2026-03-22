import React, { useState, useEffect } from 'react';
import regionsService from '../service/regionsService';
import RegionForm from '../components/RegionForm';
import Modal from '../../../product/components/Modal';
import './regionsStyle.css';

const RegionsPage = () => {
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [regionToDelete, setRegionToDelete] = useState(null);

  useEffect(() => {
    loadRegions();
  }, []);

  const loadRegions = async () => {
    try {
      setLoading(true);
      const data = await regionsService.getAll();
      setRegions(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las regiones');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedRegion(null);
    setShowForm(true);
  };

  const handleEdit = (region) => {
    setSelectedRegion(region);
    setShowForm(true);
  };

  const handleDelete = (region) => {
    setRegionToDelete(region);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!regionToDelete) return;
    try {
      await regionsService.delete(regionToDelete._id);
      loadRegions();
      setShowDeleteModal(false);
      setRegionToDelete(null);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.response?.data?.error || err.message || 'Error al eliminar la región';
      setError(errorMsg);
      console.error('Error detallado:', err.response?.data || err);
    }
  };

  const handleSaved = () => {
    loadRegions();
  };

  const filteredRegions = regions.filter(region =>
    region.RegionDescription?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    region.RegionName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="regions-page">
      <div className="regions-header">
        <h1>Regiones - Northwind</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Buscar regiones..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="btn primary" onClick={handleCreate}>Nueva Región</button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Cargando regiones...</div>
      ) : (
        <div className="regions-table">
          <table>
            <thead>
              <tr>
                <th>Región</th>
                <th>Descripción</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredRegions.map(region => (
                <tr key={region._id}>
                  <td>{region.RegionName}</td>
                  <td>{region.RegionDescription}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn secondary" onClick={() => handleEdit(region)}>Editar</button>
                      <button className="btn danger" onClick={() => handleDelete(region)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredRegions.length === 0 && (
            <div className="no-data">No se encontraron regiones</div>
          )}
        </div>
      )}
      
      <RegionForm
        open={showForm}
        region={selectedRegion}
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
        <p>¿Estás seguro de que quieres eliminar la región "{regionToDelete?.RegionDescription}"?</p>
        <p>Esta acción no se puede deshacer.</p>
      </Modal>
    </div>
  );
};

export default RegionsPage;
