import React, { useState, useEffect } from 'react';
import orderDetailsService from '../service/orderDetailsService';
import OrderDetailForm from '../components/OrderDetailForm';
import './orderDetailsStyle.css';
import Modal from '../../../product/components/Modal';

const OrderDetailsPage = () => {

  const [orderDetails, setOrderDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);

  const [orderToDelete, setOrderToDelete] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    loadOrderDetails();
  }, []);

  const loadOrderDetails = async () => {
    try {

      setLoading(true);

      const data = await orderDetailsService.getAll();

      setOrderDetails(data || []);
      setError(null);

    } catch (err) {

      setError('Error al cargar los detalles de orden');
      console.error(err);

    } finally {

      setLoading(false);

    }
  };

  const handleCreate = () => {
    setSelectedDetail(null);
    setModalOpen(true);
  };

  const handleEdit = (detail) => {
    setSelectedDetail(detail);
    setModalOpen(true);
  };

  const handleDelete = (detail) => {
    setOrderToDelete(detail);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {

    if (!orderToDelete) return;

    try {

      await orderDetailsService.delete(orderToDelete._id);

      setShowDeleteModal(false);
      setOrderToDelete(null);

      loadOrderDetails();

    } catch (err) {

      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Error al eliminar orden';

      setError(errorMsg);

      console.error('Error detallado:', err.response?.data || err);
    }
  };

  const filteredDetails = orderDetails.filter(detail =>
    String(detail?.OrderID || '').includes(searchTerm) ||
    String(detail?.ProductID || '').includes(searchTerm)
  );

  return (

    <div className="order-details-page">

      <div className="order-details-header">

        <h1>Detalles de Órdenes - Northwind</h1>

        <div>

          <input
            type="text"
            placeholder="Buscar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          <button
            onClick={handleCreate}
            className="create-btn"
          >
            Nuevo
          </button>

        </div>

      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {loading ? (
        <div>Cargando...</div>
      ) : (

        <table className="order-details-table">

          <thead>
            <tr>
              <th>ID Orden</th>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Descuento</th>
              <th>Subtotal</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>

            {filteredDetails.map((detail) => {

              const subtotal =
                (detail.UnitPrice || 0) *
                (detail.Quantity || 0) *
                (1 - (detail.Discount || 0));

              return (

                <tr key={detail._id}>

                  <td>
                    Orden #{detail.OrderID?.OrderID || detail.OrderID?._id?.slice(-5) || "-"}
                  </td>

                  <td>
                    {detail.ProductID?.ProductName || "Producto"}
                  </td>

                  <td>
                    ${(detail.UnitPrice || 0).toFixed(2)}
                  </td>

                  <td>
                    {detail.Quantity || 0}
                  </td>

                  <td>
                    {((detail.Discount || 0) * 100).toFixed(0)}%
                  </td>

                  <td>
                    ${subtotal.toFixed(2)}
                  </td>

                  <td>

                    <button
                      onClick={() => handleEdit(detail)}
                      className="edit-btn"
                    >
                      Editar
                    </button>

                    <button
                      className="btn danger"
                      onClick={() => handleDelete(detail)}
                    >
                      Eliminar
                    </button>

                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      )}

      <OrderDetailForm
        open={modalOpen}
        orderDetail={selectedDetail}
        onClose={() => setModalOpen(false)}
        onSaved={loadOrderDetails}
      />

      <Modal
        open={showDeleteModal}
        title="Confirmar Eliminación"
        onClose={() => setShowDeleteModal(false)}
        showCancel={true}
        confirmText="Eliminar"
        onConfirm={confirmDelete}
      >

        <p>¿Estás seguro de que quieres eliminar este detalle?</p>
        <p>Esta acción no se puede deshacer.</p>

      </Modal>

    </div>

  );
};

export default OrderDetailsPage;

