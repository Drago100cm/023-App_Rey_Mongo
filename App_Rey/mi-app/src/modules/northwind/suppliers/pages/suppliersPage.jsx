import React, { useState, useEffect } from "react";
import suppliersService from "../service/suppliersService";
import Modal from "../../../product/components/Modal";
import axios from "axios";
import "./suppliersStyle.css";

const SuppliersPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  const [productos, setProductos] = useState([
    { nombre: "", cantidad: 1 }
  ]);

  const [fechaEntrega, setFechaEntrega] = useState("");

  useEffect(() => {
    loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    try {
      const data = await suppliersService.getAll();

      if (Array.isArray(data)) setSuppliers(data);
      else if (Array.isArray(data?.data)) setSuppliers(data.data);
      else setSuppliers([]);
    } catch (error) {
      console.error(error);
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 ABRIR MODAL
  const handleOpenModal = (supplier) => {
    if (!supplier?.SupplierID) {
      alert("Proveedor inválido");
      return;
    }

    setSelectedSupplier(supplier);
    setShowModal(true);
  };

  // 🔥 AGREGAR PRODUCTO
  const addProducto = () => {
    setProductos([...productos, { nombre: "", cantidad: 1 }]);
  };

  // 🔥 CAMBIAR PRODUCTO
  const handleProductoChange = (index, field, value) => {
    const nuevos = [...productos];
    nuevos[index][field] = value;
    setProductos(nuevos);
  };

  // 🔥 ELIMINAR PRODUCTO
  const removeProducto = (index) => {
    const nuevos = productos.filter((_, i) => i !== index);
    setProductos(nuevos);
  };

  // 🔥 GENERAR PDF
  const handleGenerarPDF = async () => {
    try {
      if (!selectedSupplier?.SupplierID) {
        alert("Proveedor inválido");
        return;
      }

      const id = Number(selectedSupplier.SupplierID);

      if (isNaN(id)) {
        alert("SupplierID inválido");
        return;
      }

      const res = await axios.post(
        `http://localhost:3690/api/pdf/${id}`,
        {
          productos,
          fechaEntrega
        },
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "solicitud.pdf");
      document.body.appendChild(link);
      link.click();

      setShowModal(false);
    } catch (error) {
      console.error("Error PDF:", error);
      alert("Error al generar PDF");
    }
  };

  return (
    <div className="suppliers-page">
      <h1>Proveedores</h1>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Empresa</th>
              <th>Contacto</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {suppliers.map((s) => (
              <tr key={s.SupplierID}>
                <td>{s.SupplierID}</td>
                <td>{s.CompanyName}</td>
                <td>{s.ContactName}</td>

                <td>
                  <div style={{ display: "flex", gap: "5px" }}>

                    {/* EDITAR */}
                    <button
                      className="btn secondary"
                      onClick={() => handleEdit(s)}
                    >
                      Editar
                    </button>

                    {/* ELIMINAR */}
                    <button
                      className="btn danger"
                      onClick={() => handleDelete(s)}
                    >
                      Eliminar
                    </button>

                    {/* PDF */}
                    <button
                      className="btn success"
                      onClick={() => handleOpenModal(s)}
                    >
                      🛒 Solicitar
                    </button>

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* 🔥 MODAL */}
      {showModal && (
        <Modal open={showModal} onClose={() => setShowModal(false)}>
          <h2>Solicitud de Compra</h2>

          <p>
            Proveedor: <b>{selectedSupplier?.CompanyName}</b>
          </p>

          <input
            type="date"
            value={fechaEntrega}
            onChange={(e) => setFechaEntrega(e.target.value)}
          />

          <h3>Productos</h3>

          {productos.map((p, index) => (
            <div key={index} style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
              <input
                type="text"
                placeholder="Producto"
                value={p.nombre}
                onChange={(e) =>
                  handleProductoChange(index, "nombre", e.target.value)
                }
              />

              <input
                type="number"
                min="1"
                value={p.cantidad}
                onChange={(e) =>
                  handleProductoChange(index, "cantidad", e.target.value)
                }
              />

              <button onClick={() => removeProducto(index)}>❌</button>
            </div>
          ))}

          <button onClick={addProducto}>➕ Agregar producto</button>

          <br /><br />

          <button onClick={handleGenerarPDF}>
            📄 Generar PDF
          </button>
        </Modal>
      )}
    </div>
  );
};

export default SuppliersPage;