import React, { useState, useEffect } from "react";
import customersService from "../service/customersService";
import Modal from "../../../product/components/Modal";

const CustomerFormModal = ({ open, onClose, onSaved, customer }) => {
  const [formData, setFormData] = useState({
    CompanyName: "",
    ContactName: "",
    ContactTitle: "",
    Address: "",
    City: "",
    Region: "",
    PostalCode: "",
    Country: "",
    Phone: "",
    Fax: ""
  });

  const [loading, setLoading] = useState(false);
  const isEdit = !!customer;

  // Cargar datos si estamos editando
  useEffect(() => {
    if (customer) {
      setFormData({
        CompanyName: customer.CompanyName || "",
        ContactName: customer.ContactName || "",
        ContactTitle: customer.ContactTitle || "",
        Address: customer.Address || "",
        City: customer.City || "",
        Region: customer.Region || "",
        PostalCode: customer.PostalCode || "",
        Country: customer.Country || "",
        Phone: customer.Phone || "",
        Fax: customer.Fax || ""
      });
    } else {
      resetForm();
    }
  }, [customer]);

  const resetForm = () => {
    setFormData({
      CompanyName: "",
      ContactName: "",
      ContactTitle: "",
      Address: "",
      City: "",
      Region: "",
      PostalCode: "",
      Country: "",
      Phone: "",
      Fax: ""
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    // Evitar error si viene del botón del modal que no pasa event
    if (e?.preventDefault) e.preventDefault();

    try {
      setLoading(true);

      if (isEdit) {
        await customersService.update(customer._id, formData);
      } else {
        await customersService.create(formData);
      }

      onSaved();
      onClose();
      resetForm();

    } catch (err) {
      console.error("Error guardando cliente", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title={isEdit ? "Editar Cliente" : "Nuevo Cliente"}
      onClose={onClose}
      confirmText={isEdit ? "Actualizar" : "Crear"}
      onConfirm={handleSubmit}
      showCancel={true}
    >
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label>Empresa *</label>
          <input
            name="CompanyName"
            value={formData.CompanyName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Nombre de Contacto</label>
          <input
            name="ContactName"
            value={formData.ContactName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Título</label>
          <input
            name="ContactTitle"
            value={formData.ContactTitle}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Dirección</label>
          <input
            name="Address"
            value={formData.Address}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Ciudad</label>
          <input
            name="City"
            value={formData.City}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Región</label>
          <input
            name="Region"
            value={formData.Region}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Código Postal</label>
          <input
            name="PostalCode"
            value={formData.PostalCode}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>País</label>
          <input
            name="Country"
            value={formData.Country}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Teléfono</label>
          <input
            name="Phone"
            value={formData.Phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Fax</label>
          <input
            name="Fax"
            value={formData.Fax}
            onChange={handleChange}
          />
        </div>

      </form>
    </Modal>
  );
};

export default CustomerFormModal;