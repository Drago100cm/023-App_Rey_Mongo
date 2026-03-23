const Supplier = require("../models/Supplier.models");

// Guardar un nuevo proveedor
const guardar = async (req, res) => {
  try {
    const {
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
    } = req.body;

    if (!CompanyName) {
      return res.status(400).json({
        status: "error",
        message: "CompanyName es obligatorio"
      });
    }

    // Buscar el último SupplierID para generar el siguiente
    const ultimoProveedor = await Supplier.findOne().sort({ SupplierID: -1 });
    const nuevoSupplierID = ultimoProveedor ? ultimoProveedor.SupplierID + 1 : 1;

    const nuevoProveedor = new Supplier({
      SupplierID: nuevoSupplierID,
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
    const proveedores = await Supplier.find().sort({ SupplierID: 1 });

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

// Buscar proveedor por SupplierID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const supplierId = Number(id);

    if (isNaN(supplierId)) {
      return res.status(400).json({
        status: "error",
        message: "SupplierID inválido"
      });
    }

    const proveedor = await Supplier.findOne({ SupplierID: supplierId });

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

// Actualizar proveedor por SupplierID
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const supplierId = Number(id);
    const actualizacion = req.body;

    if (isNaN(supplierId)) {
      return res.status(400).json({
        status: "error",
        message: "SupplierID inválido"
      });
    }

    const proveedorActualizado = await Supplier.findOneAndUpdate(
      { SupplierID: supplierId },
      actualizacion,
      { new: true, runValidators: true }
    );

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

// Eliminar proveedor por SupplierID
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    const supplierId = Number(id);

    if (isNaN(supplierId)) {
      return res.status(400).json({
        status: "error",
        message: "SupplierID inválido"
      });
    }

    const proveedorEliminado = await Supplier.findOneAndDelete({
      SupplierID: supplierId
    });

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