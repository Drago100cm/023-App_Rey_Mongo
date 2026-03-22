import React, { useState, useEffect } from "react";
import Modal from "../../../product/components/Modal";
import orderDetailsService from "../service/orderDetailsService";
import ordersService from "../../orders/service/ordersService";
import productsNorthwindService from "../../products/service/productsNorthwindService";

const OrderDetailForm = ({ open, orderDetail, onClose, onSaved }) => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    OrderID: "",
    ProductID: "",
    UnitPrice: "",
    Quantity: 1,
    Discount: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (open) {
      loadData();

      if (orderDetail) {
        setFormData({
          OrderID: orderDetail.OrderID?._id || orderDetail.OrderID || "",
          ProductID: orderDetail.ProductID?._id || orderDetail.ProductID || "",
          UnitPrice: orderDetail.UnitPrice || "",
          Quantity: orderDetail.Quantity || 1,
          Discount: orderDetail.Discount || 0,
        });
      } else {
        setFormData({
          OrderID: "",
          ProductID: "",
          UnitPrice: "",
          Quantity: 1,
          Discount: 0,
        });
      }

      setError(null);
    }
  }, [open, orderDetail]);

  const loadData = async () => {
    try {
      const ordersData = await ordersService.getAll();
      const productsData = await productsNorthwindService.getAll();

      setOrders(ordersData);
      setProducts(productsData);
    } catch (err) {
      console.error("Error cargando datos:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    try {
      const dataToSend = {
        OrderID: formData.OrderID,
        ProductID: formData.ProductID,
        UnitPrice: parseFloat(formData.UnitPrice) || 0,
        Quantity: parseInt(formData.Quantity) || 1,
        Discount: parseFloat(formData.Discount) || 0,
      };

      if (orderDetail) {
        await orderDetailsService.update(orderDetail._id, dataToSend);
      } else {
        await orderDetailsService.create(dataToSend);
      }

      if (onSaved) onSaved();
      onClose();
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Error al guardar";

      setError(errorMsg);
    }

    setLoading(false);
  };

  return (
    <Modal
      title={orderDetail ? "Editar Detalle de Orden" : "Crear Detalle de Orden"}
      open={open}
      onClose={onClose}
      onConfirm={handleSubmit}
      loading={loading}
      error={error}
    >
      <form>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
            marginBottom: "1rem",
          }}
        >
          {/* ORDEN */}
          <label>
            Orden *
            <select
              name="OrderID"
              value={formData.OrderID}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar orden</option>

              {orders.map((order) => (
                <option key={order._id} value={order._id}>
                  Orden #{order.OrderID}
                </option>
              ))}
            </select>
          </label>

          {/* PRODUCTO */}
          <label>
            Producto *
            <select
              name="ProductID"
              value={formData.ProductID}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar producto</option>

              {products.map((product) => (
                <option key={product._id} value={product._id}>
                  {product.ProductName}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
            marginBottom: "1rem",
          }}
        >
          <label>
            Precio Unitario *
            <input
              type="number"
              name="UnitPrice"
              value={formData.UnitPrice}
              onChange={handleChange}
              step="0.01"
              required
            />
          </label>

          <label>
            Cantidad *
            <input
              type="number"
              name="Quantity"
              value={formData.Quantity}
              onChange={handleChange}
              min="1"
              required
            />
          </label>
        </div>

        <label>
          Descuento
          <input
            type="number"
            name="Discount"
            value={formData.Discount}
            onChange={handleChange}
            step="0.01"
            min="0"
            max="1"
          />
        </label>
      </form>
    </Modal>
  );
};

export default OrderDetailForm;