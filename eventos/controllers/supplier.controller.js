const Supplier = require("../models/Supplier.models");

// Guardar un nuevo proveedor
const guardar = async (req, res) => {
  try {
    const { CompanyName, ContactName, ContactTitle, Address, City, Region, PostalCode, Country, Phone, Fax, HomePage } = req.body;

    if (!CompanyName) {
      return res.status(400).json({
        status: "error",
        message: "CompanyName es obligatorio"
      });
    }

    const nuevoProveedor = new Supplier({
      CompanyName,
      ContactName,
      ContactTitle,
      Address,
      City,
      Region,
      PostalCode,
      Country,
      Phone,
      Fax,
      HomePage
    });

    const proveedorGuardado = await nuevoProveedor.save();

    return res.status(201).json({
      status: "success",
      message: "Proveedor guardado exitosamente",
      data: proveedorGuardado
    });
  } catch (error) {
    console.error("Error al guardar proveedor:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todos los proveedores
const listar = async (req, res) => {
  try {
    const proveedores = await Supplier.find();

    return res.status(200).json({
      status: "success",
      message: "Proveedores encontrados",
      data: proveedores
    });
  } catch (error) {
    console.error("Error al listar proveedores:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar proveedor por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const proveedor = await Supplier.findById(id);

    if (!proveedor) {
      return res.status(404).json({
        status: "error",
        message: "Proveedor no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Proveedor encontrado",
      data: proveedor
    });
  } catch (error) {
    console.error("Error al buscar proveedor:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar proveedor
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const proveedorActualizado = await Supplier.findByIdAndUpdate(id, actualizacion, { new: true });

    if (!proveedorActualizado) {
      return res.status(404).json({
        status: "error",
        message: "Proveedor no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Proveedor actualizado exitosamente",
      data: proveedorActualizado
    });
  } catch (error) {
    console.error("Error al actualizar proveedor:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar proveedor
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const proveedorEliminado = await Supplier.findByIdAndDelete(id);

    if (!proveedorEliminado) {
      return res.status(404).json({
        status: "error",
        message: "Proveedor no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Proveedor eliminado exitosamente",
      data: proveedorEliminado
    });
  } catch (error) {
    console.error("Error al eliminar proveedor:", error);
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
