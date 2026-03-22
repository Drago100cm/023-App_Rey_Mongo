const Product = require("../models/Product.models");
const Category = require("../models/category.models");
const Supplier = require("../models/Supplier.models");

// Guardar un nuevo producto
const guardar = async (req, res) => {
  try {
    const { ProductName, SupplierID, CategoryID, QuantityPerUnit, UnitPrice, UnitsInStock, UnitsOnOrder, ReorderLevel, Discontinued } = req.body;

    if (!ProductName || !CategoryID) {
      return res.status(400).json({
        status: "error",
        message: "ProductName y CategoryID son obligatorios"
      });
    }

    const nuevoProducto = new Product({
      ProductName,
      SupplierID,
      CategoryID,
      QuantityPerUnit,
      UnitPrice: UnitPrice || 0,
      UnitsInStock: UnitsInStock || 0,
      UnitsOnOrder: UnitsOnOrder || 0,
      ReorderLevel: ReorderLevel || 0,
      Discontinued: Discontinued || false
    });

    const productoGuardado = await nuevoProducto.save();

    return res.status(201).json({
      status: "success",
      message: "Producto guardado exitosamente",
      data: productoGuardado
    });
  } catch (error) {
    console.error("Error al guardar producto:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todos los productos
const listar = async (req, res) => {
  try {
    const productos = await Product.find().populate("CategoryID").populate("SupplierID");

    return res.status(200).json({
      status: "success",
      message: "Productos encontrados",
      data: productos
    });
  } catch (error) {
    console.error("Error al listar productos:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar producto por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Product.findById(id).populate("CategoryID").populate("SupplierID");

    if (!producto) {
      return res.status(404).json({
        status: "error",
        message: "Producto no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Producto encontrado",
      data: producto
    });
  } catch (error) {
    console.error("Error al buscar producto:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar producto
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const productoActualizado = await Product.findByIdAndUpdate(id, actualizacion, { new: true }).populate("CategoryID").populate("SupplierID");

    if (!productoActualizado) {
      return res.status(404).json({
        status: "error",
        message: "Producto no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Producto actualizado exitosamente",
      data: productoActualizado
    });
  } catch (error) {
    console.error("Error al actualizar producto:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar producto
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const productoEliminado = await Product.findByIdAndDelete(id);

    if (!productoEliminado) {
      return res.status(404).json({
        status: "error",
        message: "Producto no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Producto eliminado exitosamente",
      data: productoEliminado
    });
  } catch (error) {
    console.error("Error al eliminar producto:", error);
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
