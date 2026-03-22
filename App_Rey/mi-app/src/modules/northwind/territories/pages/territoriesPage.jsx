import React, { useState, useEffect } from "react";
import territoriesService from "../service/territoriesService";
import TerritoryFormModal from "../components/TerritoryForm";
import Modal from "../../../product/components/Modal";
import "./territoriesStyle.css";

const TerritoriesPage = () => {
  const [territories, setTerritories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedTerritory, setSelectedTerritory] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [territoryToDelete, setTerritoryToDelete] = useState(null);

  useEffect(() => {
    loadTerritories();
  }, []);

  const loadTerritories = async () => {
    try {
      setLoading(true);
      const data = await territoriesService.getAll();
      setTerritories(data);
      setError(null);
    } catch (err) {
      setError("Error al cargar los territorios");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedTerritory(null);
    setShowForm(true);
  };

  const handleEdit = (territory) => {
    setSelectedTerritory(territory);
    setShowForm(true);
  };

  const handleDelete = (territory) => {
    setTerritoryToDelete(territory);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!territoryToDelete) return;
    try {
      await territoriesService.remove(territoryToDelete._id);
      loadTerritories();
      setShowDeleteModal(false);
      setTerritoryToDelete(null);
    } catch (err) {
      console.error("Error eliminando territorio", err);
      setError("No se pudo eliminar el territorio");
    }
  };

  const filteredTerritories = territories.filter(t =>
    t.TerritoryDescription?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.TerritoryID?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="territories-page">
      <div className="territories-header">
        <h1>Territorios - Northwind</h1>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <input
            type="text"
            placeholder="Buscar territorios..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="btn primary" onClick={handleCreate}>Nuevo Territorio</button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Cargando territorios...</div>
      ) : (
        <div className="territories-table">
          <table>
            <thead>
              <tr>
                <th>ID Territorio</th>
                <th>Descripción</th>
                <th>ID Región</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredTerritories.map(t => (
                <tr key={t._id || t.TerritoryID}>
                  <td>{t.TerritoryID}</td>
                  <td>{t.TerritoryDescription}</td>
                  <td>{t.RegionID?.RegionName || t.RegionID}</td>
                  <td>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button className="btn secondary" onClick={() => handleEdit(t)}>Editar</button>
                      <button className="btn danger" onClick={() => handleDelete(t)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredTerritories.length === 0 && (
            <div className="no-data">No se encontraron territorios</div>
          )}
        </div>
      )}

      <TerritoryFormModal
        open={showForm}
        territory={selectedTerritory}
        onClose={() => setShowForm(false)}
        onSaved={loadTerritories}
      />

      <Modal
        open={showDeleteModal}
        title="Confirmar Eliminación"
        onClose={() => setShowDeleteModal(false)}
        showCancel={true}
        confirmText="Eliminar"
        onConfirm={confirmDelete}
      >
        <p>¿Estás seguro de eliminar "{territoryToDelete?.TerritoryDescription}"?</p>
      </Modal>
    </div>
  );
};

export default TerritoriesPage;