import React, { useState, useEffect } from "react";
import territoriesService from "../service/territoriesService";
import Modal from "../../../product/components/Modal";
import "./TerritoriesStyle.css";

const TerritoryFormModal = ({ open, onClose, onSaved, territory }) => {
  const [formData, setFormData] = useState({
    TerritoryDescription: "",
    RegionID: ""
  });
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(false);
  const isEdit = !!territory;

  useEffect(() => {
    loadRegions();
  }, []);

  useEffect(() => {
    if (territory) {
      setFormData({
        TerritoryDescription: territory.TerritoryDescription || "",
        RegionID: territory.RegionID || ""
      });
    } else {
      resetForm();
    }
  }, [territory]);

  const loadRegions = async () => {
    try {
      const data = await territoriesService.getRegions();
      setRegions(data);
    } catch (err) {
      console.error("Error cargando regiones", err);
    }
  };

  const resetForm = () => {
    setFormData({ TerritoryDescription: "", RegionID: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    try {
      setLoading(true);
      if (isEdit) {
        await territoriesService.update(territory._id, formData);
      } else {
        await territoriesService.create(formData);
      }
      onSaved();
      onClose();
      resetForm();
    } catch (err) {
      console.error("Error guardando territorio", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title={isEdit ? "Editar Territorio" : "Nuevo Territorio"}
      onClose={onClose}
      confirmText={isEdit ? "Actualizar" : "Crear"}
      onConfirm={handleSubmit}
      showCancel={true}
    >
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Descripción *</label>
          <input
            name="TerritoryDescription"
            value={formData.TerritoryDescription}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Región *</label>
          <select
            name="RegionID"
            value={formData.RegionID}
            onChange={handleChange}
            required
          >
            <option value="">Selecciona una región</option>
            {regions.map(r => (
              <option key={r._id} value={r._id}>{r.RegionName}</option>
            ))}
          </select>
        </div>
      </form>
    </Modal>
  );
};

export default TerritoryFormModal;