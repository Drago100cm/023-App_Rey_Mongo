import React, { useState, useEffect } from "react";
import Modal from "../../../product/components/Modal";
import suppliersService from "../service/suppliersService";
import "./supplierFormStyle.css";

const emptyForm = {
  SupplierID: "",
  CompanyName: "",
  ContactName: "",
  ContactTitle: "",
  Address: "",
  City: "",
  Region: "",
  PostalCode: "",
  Country: "",
  Phone: "",
  Fax: "",
  HomePage: "",
};

const SupplierForm = ({ open, supplier, onClose, onSaved }) => {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (supplier) {
      setFormData({
        SupplierID: supplier.SupplierID || "",
        CompanyName: supplier.CompanyName || "",
        ContactName: supplier.ContactName || "",
        ContactTitle: supplier.ContactTitle || "",
        Address: supplier.Address || "",
        City: supplier.City || "",
        Region: supplier.Region || "",
        PostalCode: supplier.PostalCode || "",
        Country: supplier.Country || "",
        Phone: supplier.Phone || "",
        Fax: supplier.Fax || "",
        HomePage: supplier.HomePage || "",
      });
    } else {
      setFormData(emptyForm);
    }

    setError("");
  }, [supplier, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      if (!formData.CompanyName.trim()) {
        setError("El nombre de la empresa es obligatorio");
        return;
      }

      if (supplier) {
        await suppliersService.update(supplier.SupplierID, formData);
      } else {
        await suppliersService.create(formData);
      }

      if (onSaved) await onSaved();
      onClose();
    } catch (err) {
      console.error("Error detallado:", err?.response?.data || err);

      const errorMsg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "Error al guardar el proveedor";

      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title={supplier ? "Editar Proveedor" : "Nuevo Proveedor"}
      onClose={onClose}
      showCancel={true}
      confirmText={loading ? "Guardando..." : "Guardar"}
      onConfirm={handleSubmit}
    >
      <form className="supplier-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label>ID</label>
          <input
            type="number"
            name="SupplierID"
            value={formData.SupplierID}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Nombre de Empresa</label>
          <input
            type="text"
            name="CompanyName"
            value={formData.CompanyName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label>Nombre de Contacto</label>
            <input
              type="text"
              name="ContactName"
              value={formData.ContactName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Título de Contacto</label>
            <input
              type="text"
              name="ContactTitle"
              value={formData.ContactTitle}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Dirección</label>
          <input
            type="text"
            name="Address"
            value={formData.Address}
            onChange={handleChange}
          />
        </div>

        <div className="form-grid-3">
          <div className="form-group">
            <label>Ciudad</label>
            <input
              type="text"
              name="City"
              value={formData.City}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Región</label>
            <input
              type="text"
              name="Region"
              value={formData.Region}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Código Postal</label>
            <input
              type="text"
              name="PostalCode"
              value={formData.PostalCode}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>País</label>
          <input
            type="text"
            name="Country"
            value={formData.Country}
            onChange={handleChange}
          />
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label>Teléfono</label>
            <input
              type="text"
              name="Phone"
              value={formData.Phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Fax</label>
            <input
              type="text"
              name="Fax"
              value={formData.Fax}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Página Web</label>
          <input
            type="url"
            name="HomePage"
            value={formData.HomePage}
            onChange={handleChange}
          />
        </div>

        {error && <div className="form-error">{error}</div>}
      </form>
    </Modal>
  );
};

export default SupplierForm;