import React, { useState, useEffect } from "react";
import suppliersService from "../service/suppliersService";
import Modal from "../../../product/components/Modal";
import SupplierForm from "../components/SupplierForm";
import axios from "axios";
import "./suppliersStyle.css";

const SuppliersPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal crear/editar
  const [showFormModal, setShowFormModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  // Modal solicitud PDF
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedRequestSupplier, setSelectedRequestSupplier] = useState(null);

  // Modal eliminar
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [supplierToDelete, setSupplierToDelete] = useState(null);

  const [productos, setProductos] = useState([{ nombre: "", cantidad: 1 }]);
  const [fechaEntrega, setFechaEntrega] = useState("");

  useEffect(() => {
    loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    try {
      const data = await suppliersService.getAll();
      setSuppliers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error cargando proveedores:", error);
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  };

  // ===== CREAR / EDITAR =====
  const handleCreate = () => {
    setSelectedSupplier(null);
    setShowFormModal(true);
  };

  const handleEdit = (supplier) => {
    setSelectedSupplier(supplier);
    setShowFormModal(true);
  };

  const handleCloseFormModal = () => {
    setShowFormModal(false);
    setSelectedSupplier(null);
  };

  // ===== ELIMINAR =====
  const handleDelete = (supplier) => {
    setSupplierToDelete(supplier);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!supplierToDelete) return;

    try {
      await suppliersService.delete(supplierToDelete.SupplierID);

      setShowDeleteModal(false);
      setSupplierToDelete(null);

      loadSuppliers();
    } catch (error) {
      console.error("Error eliminando proveedor:", error);
      alert("Error al eliminar proveedor");
    }
  };

  // ===== MODAL PDF =====
  const handleOpenRequestModal = (supplier) => {
    setSelectedRequestSupplier(supplier);
    setProductos([{ nombre: "", cantidad: 1 }]);
    setFechaEntrega("");
    setShowRequestModal(true);
  };

  const handleCloseRequestModal = () => {
    setShowRequestModal(false);
    setSelectedRequestSupplier(null);
  };

  const addProducto = () => {
    setProductos((prev) => [...prev, { nombre: "", cantidad: 1 }]);
  };

  const handleProductoChange = (index, field, value) => {
    setProductos((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: field === "cantidad" ? Number(value) || 1 : value,
            }
          : item
      )
    );
  };

  const removeProducto = (index) => {
    setProductos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleGenerarPDF = async () => {
    try {
      const id = Number(selectedRequestSupplier.SupplierID);

      const productosValidos = productos.filter(
        (p) => p.nombre.trim() && Number(p.cantidad) > 0
      );

      const res = await axios.post(
        `http://localhost:3690/api/pdf/${id}`,
        {
          productos: productosValidos,
          fechaEntrega: fechaEntrega || "Por confirmar",
        },
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `Solicitud_${selectedRequestSupplier.CompanyName}.pdf`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();

      handleCloseRequestModal();
    } catch (error) {
      console.error("Error PDF:", error);
      alert("Error al generar PDF");
    }
  };

  return (
    <div className="suppliers-page">
      <div className="suppliers-header">
        <h1>Proveedores</h1>

        <button className="btn primary" onClick={handleCreate}>
          Nuevo proveedor
        </button>
      </div>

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
                <td>{s.ContactName || "-"}</td>

                <td>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      className="btn secondary"
                      onClick={() => handleEdit(s)}
                    >
                      Editar
                    </button>

                    <button
                      className="btn danger"
                      onClick={() => handleDelete(s)}
                    >
                      Eliminar
                    </button>

                    <button
                      className="btn success"
                      onClick={() => handleOpenRequestModal(s)}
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

      {/* MODAL FORM */}
      <SupplierForm
        open={showFormModal}
        supplier={selectedSupplier}
        onClose={handleCloseFormModal}
        onSaved={loadSuppliers}
      />

      {/* MODAL PDF */}
      {showRequestModal && (
        <Modal
          open={showRequestModal}
          title="Solicitud de Compra"
          onClose={handleCloseRequestModal}
          showCancel={true}
          confirmText="Generar PDF"
          onConfirm={handleGenerarPDF}
        >
          <p>
            Proveedor: <b>{selectedRequestSupplier?.CompanyName}</b>
          </p>

          <input
            type="date"
            value={fechaEntrega}
            onChange={(e) => setFechaEntrega(e.target.value)}
          />

          {productos.map((p, index) => (
            <div key={index} style={{ display: "flex", gap: "10px" }}>
              <input
                value={p.nombre}
                onChange={(e) =>
                  handleProductoChange(index, "nombre", e.target.value)
                }
              />
              <input
                type="number"
                value={p.cantidad}
                onChange={(e) =>
                  handleProductoChange(index, "cantidad", e.target.value)
                }
              />
              <button onClick={() => removeProducto(index)}>❌</button>
            </div>
          ))}

          <button onClick={addProducto}>➕ Agregar producto</button>
        </Modal>
      )}

      {/* MODAL ELIMINAR */}
      <Modal
        open={showDeleteModal}
        title="Confirmar Eliminación"
        onClose={() => setShowDeleteModal(false)}
        showCancel={true}
        confirmText="Eliminar"
        onConfirm={confirmDelete}
      >
        <p>
          ¿Seguro que quieres eliminar a{" "}
          <b>{supplierToDelete?.CompanyName}</b>?
        </p>
        <p style={{ color: "red" }}>
          Esta acción no se puede deshacer.
        </p>
      </Modal>
    </div>
  );
};

export default SuppliersPage;