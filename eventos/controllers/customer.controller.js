const Customer = require("../models/Customer.models");

// Guardar un nuevo cliente
const guardar = async (req, res) => {
  try {
    const {  CompanyName, ContactName, ContactTitle, Address, City, Region, PostalCode, Country, Phone, Fax } = req.body;

    if ( !CompanyName) {
      return res.status(400).json({
        status: "error",
        message: "CustomerID y CompanyName son obligatorios"
      });
    }

    const nuevoCliente = new Customer({
      CompanyName,
      ContactName,
      ContactTitle,
      Address,
      City,
      Region,
      PostalCode,
      Country,
      Phone,
      Fax
    });

    const clienteGuardado = await nuevoCliente.save();

    return res.status(201).json({
      status: "success",
      message: "Cliente guardado exitosamente",
      data: clienteGuardado
    });
  } catch (error) {
    console.error("Error al guardar cliente:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todos los clientes
const listar = async (req, res) => {
  try {
    const clientes = await Customer.find();

    return res.status(200).json({
      status: "success",
      message: "Clientes encontrados",
      data: clientes
    });
  } catch (error) {
    console.error("Error al listar clientes:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar cliente por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const cliente = await Customer.findById(id);

    if (!cliente) {
      return res.status(404).json({
        status: "error",
        message: "Cliente no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Cliente encontrado",
      data: cliente
    });
  } catch (error) {
    console.error("Error al buscar cliente:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar cliente
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const clienteActualizado = await Customer.findByIdAndUpdate(id, actualizacion, { new: true });

    if (!clienteActualizado) {
      return res.status(404).json({
        status: "error",
        message: "Cliente no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Cliente actualizado exitosamente",
      data: clienteActualizado
    });
  } catch (error) {
    console.error("Error al actualizar cliente:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar cliente
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const clienteEliminado = await Customer.findByIdAndDelete(id);

    if (!clienteEliminado) {
      return res.status(404).json({
        status: "error",
        message: "Cliente no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Cliente eliminado exitosamente",
      data: clienteEliminado
    });
  } catch (error) {
    console.error("Error al eliminar cliente:", error);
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
