const Region = require("../models/Region.models");

// Guardar una nueva región
const guardar = async (req, res) => {
  try {
    const {RegionName, RegionDescription } = req.body;

    if (!RegionName && !RegionDescription) {
      return res.status(400).json({
        status: "error",
        message: "RegionName y RegionDescription son obligatorios"
      });
    }

    const nuevaRegion = new Region({
      RegionName,
      RegionDescription
    });

    const regionGuardada = await nuevaRegion.save();

    return res.status(201).json({
      status: "success",
      message: "Región guardada exitosamente",
      data: regionGuardada
    });
  } catch (error) {
    console.error("Error al guardar región:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todas las regiones
const listar = async (req, res) => {
  try {
    const regiones = await Region.find();

    return res.status(200).json({
      status: "success",
      message: "Regiones encontradas",
      data: regiones
    });
  } catch (error) {
    console.error("Error al listar regiones:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar región por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const region = await Region.findById(id);

    if (!region) {
      return res.status(404).json({
        status: "error",
        message: "Región no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Región encontrada",
      data: region
    });
  } catch (error) {
    console.error("Error al buscar región:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar región
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const regionActualizada = await Region.findByIdAndUpdate(id, actualizacion, { new: true });

    if (!regionActualizada) {
      return res.status(404).json({
        status: "error",
        message: "Región no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Región actualizada exitosamente",
      data: regionActualizada
    });
  } catch (error) {
    console.error("Error al actualizar región:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar región
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const regionEliminada = await Region.findByIdAndDelete(id);

    if (!regionEliminada) {
      return res.status(404).json({
        status: "error",
        message: "Región no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Región eliminada exitosamente",
      data: regionEliminada
    });
  } catch (error) {
    console.error("Error al eliminar región:", error);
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
