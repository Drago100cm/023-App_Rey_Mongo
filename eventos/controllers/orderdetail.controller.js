const OrderDetail = require("../models/OrderDetail.models");
const Order = require("../models/Order.models");
const Product = require("../models/Product.models");

// Guardar un nuevo detalle de orden
const guardar = async (req, res) => {
  try {
    const { OrderID, ProductID, UnitPrice, Quantity, Discount } = req.body;

    if (!OrderID || !ProductID) {
      return res.status(400).json({
        status: "error",
        message: "OrderID y ProductID son obligatorios"
      });
    }

    const nuevoDetalleOrden = new OrderDetail({
      OrderID,
      ProductID,
      UnitPrice: UnitPrice || 0,
      Quantity: Quantity || 1,
      Discount: Discount || 0
    });

    const detalleOrdenGuardado = await nuevoDetalleOrden.save();

    return res.status(201).json({
      status: "success",
      message: "Detalle de orden guardado exitosamente",
      data: detalleOrdenGuardado
    });
  } catch (error) {
    console.error("Error al guardar detalle de orden:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todos los detalles de órdenes
const listar = async (req, res) => {
  try {
    const detallesOrdenes = await OrderDetail.find().populate("OrderID").populate("ProductID");

    return res.status(200).json({
      status: "success",
      message: "Detalles de órdenes encontrados",
      data: detallesOrdenes
    });
  } catch (error) {
    console.error("Error al listar detalles de órdenes:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar detalle de orden por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const detalleOrden = await OrderDetail.findById(id).populate("OrderID").populate("ProductID");

    if (!detalleOrden) {
      return res.status(404).json({
        status: "error",
        message: "Detalle de orden no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Detalle de orden encontrado",
      data: detalleOrden
    });
  } catch (error) {
    console.error("Error al buscar detalle de orden:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar detalle de orden
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const detalleOrdenActualizado = await OrderDetail.findByIdAndUpdate(id, actualizacion, { new: true }).populate("OrderID").populate("ProductID");

    if (!detalleOrdenActualizado) {
      return res.status(404).json({
        status: "error",
        message: "Detalle de orden no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Detalle de orden actualizado exitosamente",
      data: detalleOrdenActualizado
    });
  } catch (error) {
    console.error("Error al actualizar detalle de orden:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar detalle de orden
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const detalleOrdenEliminado = await OrderDetail.findByIdAndDelete(id);

    if (!detalleOrdenEliminado) {
      return res.status(404).json({
        status: "error",
        message: "Detalle de orden no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Detalle de orden eliminado exitosamente",
      data: detalleOrdenEliminado
    });
  } catch (error) {
    console.error("Error al eliminar detalle de orden:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

module.exports = {
  guardar,
  listar,
  buscarPorId,
  actualizar,
  eliminar
};
