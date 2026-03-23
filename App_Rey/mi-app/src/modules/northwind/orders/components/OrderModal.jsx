import React, { useState, useEffect } from "react";
import Modal from "../../../product/components/Modal";
import "./modal.css";

const OrderModal = ({ order, customers, employees, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    CustomerID: "",
    EmployeeID: "",
    Freight: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (order) {
      setFormData({
        CustomerID: order.CustomerID || "",
        EmployeeID: order.EmployeeID || "",
        Freight: order.Freight || ""
      });
    } else {
      setFormData({
        CustomerID: "",
        EmployeeID: "",
        Freight: ""
      });
    }
  }, [order]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    try {
      setLoading(true);
      setError(null);

      const orderData = {
        CustomerID: formData.CustomerID,
        EmployeeID: Number(formData.EmployeeID),
        Freight: Number(formData.Freight || 0)
      };

      if (!orderData.CustomerID) {
        setError("Debes seleccionar un cliente");
        return;
      }

      if (isNaN(orderData.EmployeeID)) {
        setError("Debes seleccionar un empleado válido");
        return;
      }

      console.log("Orden actual:", order);
      console.log("Datos enviados:", orderData);

      await onSave(orderData);
    } catch (err) {
      console.error(err);
      setError("Error al guardar la orden");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={true}
      title={order ? "Editar Orden" : "Nueva Orden"}
      onClose={onClose}
      showCancel={true}
      confirmText={loading ? "Guardando..." : "Guardar"}
      onConfirm={handleSubmit}
    >
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <label>Cliente</label>
          <select
            name="CustomerID"
            value={formData.CustomerID}
            onChange={handleChange}
            required
          >
            <option value="">Seleccionar</option>
            {customers.map((c) => (
              <option key={c.CustomerID} value={c.CustomerID}>
                {c.CompanyName}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Empleado</label>
          <select
            name="EmployeeID"
            value={formData.EmployeeID}
            onChange={handleChange}
            required
          >
            <option value="">Seleccionar</option>
            {employees.map((emp) => (
              <option key={emp.EmployeeID} value={emp.EmployeeID}>
                {emp.FirstName} {emp.LastName}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Flete</label>
          <input
            type="number"
            name="Freight"
            value={formData.Freight}
            onChange={handleChange}
          />
        </div>

        {error && (
          <div style={{ color: "red", marginBottom: "1rem" }}>
            {error}
          </div>
        )}
      </form>
    </Modal>
  );
};

export default OrderModal;