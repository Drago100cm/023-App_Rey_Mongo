import React, { useState, useEffect } from "react";
import ordersService from "../service/ordersService";
import customersService from "../../customers/service/customersService";
import employeesService from "../../employees/service/employeesService";
import Modal from "../../../product/components/Modal";
import OrderModal from "../components/OrderModal";
import "./ordersStyle.css";
import { generateOrderPDF } from "../components/pdf";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [orderToDelete, setOrderDelete] = useState(null);

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const ordersData = await ordersService.getAll();
      const customersData = await customersService.getAll();
      const employeesData = await employeesService.getAll();

      setOrders(ordersData || []);
      setCustomers(customersData || []);
      setEmployees(employeesData || []);
    } catch (error) {
      console.error("Error cargando datos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedOrder(null);
    setShowModal(true);
  };

  const handleEdit = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleDelete = (order) => {
    setOrderDelete(order);
    setShowDeleteModal(true);
  };

  const handleSave = async (orderData) => {
    try {
      if (selectedOrder) {
        await ordersService.update(selectedOrder.OrderID, orderData);
      } else {
        await ordersService.create(orderData);
      }

      setShowModal(false);
      setSelectedOrder(null);
      loadData();
    } catch (err) {
      console.error("Error guardando orden:", err);
    }
  };

  const confirmDelete = async () => {
    if (!orderToDelete) return;

    try {
      await ordersService.delete(orderToDelete.OrderID);

      setShowDeleteModal(false);
      setOrderDelete(null);

      loadData();
    } catch (err) {
      console.error("Error al eliminar orden:", err);
    }
  };

  const getCustomerName = (id) => {
    const customer = customers.find((c) => c.CustomerID === id);
    return customer ? customer.CompanyName : id;
  };

  const getEmployeeName = (id) => {
    const emp = employees.find(
      (e) => Number(e.EmployeeID) === Number(id)
    );
    return emp ? `${emp.FirstName} ${emp.LastName}` : id;
  };

  const filteredOrders = orders.filter((order) =>
    String(order?.OrderID || "").includes(searchTerm)
  );

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>Órdenes</h1>

        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <input
            placeholder="Buscar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button className="btn primary" onClick={handleCreate}>
            Nueva Orden
          </button>
        </div>
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Empleado</th>
              <th>Fecha</th>
              <th>Flete</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.OrderID}>
                <td>{order.OrderID}</td>
                <td>{getCustomerName(order.CustomerID)}</td>
                <td>{getEmployeeName(order.EmployeeID)}</td>
                <td>
                  {order.OrderDate
                    ? new Date(order.OrderDate).toLocaleDateString()
                    : "-"}
                </td>
                <td>${order.Freight}</td>

                <td>
                  <button onClick={() => handleEdit(order)}>
                    Editar
                  </button>

                  <button
                    className="btn danger"
                    onClick={() => handleDelete(order)}
                  >
                    Eliminar
                  </button>

                  <button
                    onClick={() =>
                      generateOrderPDF(
                        order,
                        getCustomerName(order.CustomerID),
                        getEmployeeName(order.EmployeeID)
                      )
                    }
                  >
                    PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <OrderModal
          order={selectedOrder}
          customers={customers}
          employees={employees}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}

      <Modal
        open={showDeleteModal}
        title="Confirmar Eliminación"
        onClose={() => setShowDeleteModal(false)}
        showCancel={true}
        confirmText="Eliminar"
        onConfirm={confirmDelete}
      >
        <p>¿Estás seguro de que quieres eliminar la orden?</p>
        <p>Esta acción no se puede deshacer.</p>
      </Modal>
    </div>
  );
};

export default OrdersPage;