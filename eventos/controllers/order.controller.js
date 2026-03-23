const Order = require("../models/Order.models");
const Customer = require("../models/Customer.models");
const Employee = require("../models/Employee.models");

// Guardar una nueva orden
const guardar = async (req, res) => {
  try {
    const { CustomerID, EmployeeID, OrderDate, RequiredDate, ShipVia, Freight, ShipName, ShipAddress, ShipCity, ShipRegion, ShipPostalCode, ShipCountry } = req.body;

    if (!CustomerID) {
      return res.status(400).json({
        status: "error",
        message: "CustomerID es obligatorio"
      });
    }

    const nuevoOrder = new Order({
      CustomerID,
      EmployeeID,
      OrderDate: OrderDate || new Date(),
      RequiredDate,
      ShipVia,
      Freight: Freight || 0,
      ShipName,
      ShipAddress,
      ShipCity,
      ShipRegion,
      ShipPostalCode,
      ShipCountry
    });

    const orderGuardado = await nuevoOrder.save();

    return res.status(201).json({
      status: "success",
      message: "Orden guardada exitosamente",
      data: orderGuardado
    });
  } catch (error) {
    console.error("Error al guardar orden:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todas las órdenes
const listar = async (req, res) => {
  try {
    const ordenes = await Order.find().populate("CustomerID").populate("EmployeeID");

    return res.status(200).json({
      status: "success",
      message: "Órdenes encontradas",
      data: ordenes
    });
  } catch (error) {
    console.error("Error al listar órdenes:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar orden por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const orden = await Order.findById(id).populate("CustomerID").populate("EmployeeID");

    if (!orden) {
      return res.status(404).json({
        status: "error",
        message: "Orden no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Orden encontrada",
      data: orden
    });
  } catch (error) {
    console.error("Error al buscar orden:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};
// Actualizar orden
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const orderActualizado = await Order.findOneAndUpdate(
      { OrderID: Number(id) },
      actualizacion,
      { new: true }
    );

    if (!orderActualizado) {
      return res.status(404).json({
        status: "error",
        message: "Orden no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Orden actualizada exitosamente",
      data: orderActualizado
    });
  } catch (error) {
    console.error("Error al actualizar orden:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar orden
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const orderEliminado = await Order.findOneAndDelete({
      OrderID: Number(id)
    });

    if (!orderEliminado) {
      return res.status(404).json({
        status: "error",
        message: "Orden no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Orden eliminada exitosamente",
      data: orderEliminado
    });
  } catch (error) {
    console.error("Error al eliminar orden:", error);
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
