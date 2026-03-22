const Category = require("../models/category.models");

// Guardar una nueva categoría
const guardar = async (req, res) => {
  try {
    const {CategoryID, CategoryName, Description, Picture } = req.body;

    if (!CategoryName) {
      return res.status(400).json({
        status: "error",
        message: "CategoryName es obligatorio"
      });
    }

    const nuevoCategoria = new Category({
        CategoryID,
      CategoryName,
      Description,
      Picture
    });

    const categoriaGuardada = await nuevoCategoria.save();

    return res.status(201).json({
      status: "success",
      message: "Categoría guardada exitosamente",
      data: categoriaGuardada
    });
  } catch (error) {
    console.error("Error al guardar categoría:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todas las categorías
const listar = async (req, res) => {
  try {
    const categorias = await Category.find();

    return res.status(200).json({
      status: "success",
      message: "Categorías encontradas",
      data: categorias
    });
  } catch (error) {
    console.error("Error al listar categorías:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar categoría por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const categoria = await Category.findById(id);

    if (!categoria) {
      return res.status(404).json({
        status: "error",
        message: "Categoría no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Categoría encontrada",
      data: categoria
    });
  } catch (error) {
    console.error("Error al buscar categoría:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar categoría
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const categoriaActualizada = await Category.findByIdAndUpdate(id, actualizacion, { new: true });

    if (!categoriaActualizada) {
      return res.status(404).json({
        status: "error",
        message: "Categoría no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Categoría actualizada exitosamente",
      data: categoriaActualizada
    });
  } catch (error) {
    console.error("Error al actualizar categoría:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar categoría
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const categoriaEliminada = await Category.findByIdAndDelete(id);

    if (!categoriaEliminada) {
      return res.status(404).json({
        status: "error",
        message: "Categoría no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Categoría eliminada exitosamente",
      data: categoriaEliminada
    });
  } catch (error) {
    console.error("Error al eliminar categoría:", error);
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
