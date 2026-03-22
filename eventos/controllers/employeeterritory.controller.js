const EmployeeTerritory = require("../models/EmployeeTerritory.models");
const Employee = require("../models/Employee.models");
const Territory = require("../models/Territory.models");

// Guardar nueva asociación empleado-territorio
const guardar = async (req, res) => {
  try {
    const { EmployeeID, TerritoryID } = req.body;

    if (!EmployeeID || !TerritoryID) {
      return res.status(400).json({
        status: "error",
        message: "EmployeeID y TerritoryID son obligatorios"
      });
    }

    const nuevaAsociacion = new EmployeeTerritory({
      EmployeeID,
      TerritoryID
    });

    const asociacionGuardada = await nuevaAsociacion.save();

    return res.status(201).json({
      status: "success",
      message: "Asociación guardada exitosamente",
      data: asociacionGuardada
    });
  } catch (error) {
    console.error("Error al guardar asociación:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todas las asociaciones
const listar = async (req, res) => {
  try {
    const asociaciones = await EmployeeTerritory.find().populate("EmployeeID").populate("TerritoryID");

    return res.status(200).json({
      status: "success",
      message: "Asociaciones encontradas",
      data: asociaciones
    });
  } catch (error) {
    console.error("Error al listar asociaciones:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar asociación por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const asociacion = await EmployeeTerritory.findById(id).populate("EmployeeID").populate("TerritoryID");

    if (!asociacion) {
      return res.status(404).json({
        status: "error",
        message: "Asociación no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Asociación encontrada",
      data: asociacion
    });
  } catch (error) {
    console.error("Error al buscar asociación:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar asociación
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const asociacionActualizada = await EmployeeTerritory.findByIdAndUpdate(id, actualizacion, { new: true }).populate("EmployeeID").populate("TerritoryID");

    if (!asociacionActualizada) {
      return res.status(404).json({
        status: "error",
        message: "Asociación no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Asociación actualizada exitosamente",
      data: asociacionActualizada
    });
  } catch (error) {
    console.error("Error al actualizar asociación:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar asociación
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const asociacionEliminada = await EmployeeTerritory.findByIdAndDelete(id);

    if (!asociacionEliminada) {
      return res.status(404).json({
        status: "error",
        message: "Asociación no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Asociación eliminada exitosamente",
      data: asociacionEliminada
    });
  } catch (error) {
    console.error("Error al eliminar asociación:", error);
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
