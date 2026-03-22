const Territory = require("../models/Territory.models");
const Region = require("../models/Region.models");

// Guardar un nuevo territorio
const guardar = async (req, res) => {
  try {
    const { TerritoryDescription, RegionID } = req.body;

    if ( !TerritoryDescription || !RegionID) {
      return res.status(400).json({
        status: "error",
        message: "TerritoryDescription y RegionID son obligatorios"
      });
    }

    const nuevoTerritorio = new Territory({
      TerritoryDescription,
      RegionID
    });

    const territorioGuardado = await nuevoTerritorio.save();

    return res.status(201).json({
      status: "success",
      message: "Territorio guardado exitosamente",
      data: territorioGuardado
    });
  } catch (error) {
    console.error("Error al guardar territorio:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todos los territorios
const listar = async (req, res) => {
  try {
    const territorios = await Territory.find().populate("RegionID");

    return res.status(200).json({
      status: "success",
      message: "Territorios encontrados",
      data: territorios
    });
  } catch (error) {
    console.error("Error al listar territorios:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar territorio por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const territorio = await Territory.findById(id).populate("RegionID");

    if (!territorio) {
      return res.status(404).json({
        status: "error",
        message: "Territorio no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Territorio encontrado",
      data: territorio
    });
  } catch (error) {
    console.error("Error al buscar territorio:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar territorio
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const territorioActualizado = await Territory.findByIdAndUpdate(id, actualizacion, { new: true }).populate("RegionID");

    if (!territorioActualizado) {
      return res.status(404).json({
        status: "error",
        message: "Territorio no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Territorio actualizado exitosamente",
      data: territorioActualizado
    });
  } catch (error) {
    console.error("Error al actualizar territorio:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar territorio
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const territorioEliminado = await Territory.findByIdAndDelete(id);

    if (!territorioEliminado) {
      return res.status(404).json({
        status: "error",
        message: "Territorio no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Territorio eliminado exitosamente",
      data: territorioEliminado
    });
  } catch (error) {
    console.error("Error al eliminar territorio:", error);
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
