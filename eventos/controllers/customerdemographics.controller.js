const CustomerDemographics = require("../models/customerDemographics.models");

// Guardar nueva demografía de cliente
const guardar = async (req, res) => {
  try {
    const { CustomerTypeID, CustomerDesc } = req.body;

    if (!CustomerTypeID) {
      return res.status(400).json({
        status: "error",
        message: "CustomerTypeID es obligatorio"
      });
    }

    const nuevaDemografia = new CustomerDemographics({
      CustomerTypeID,
      CustomerDesc
    });

    const demografiaGuardada = await nuevaDemografia.save();

    return res.status(201).json({
      status: "success",
      message: "Demografía guardada exitosamente",
      data: demografiaGuardada
    });
  } catch (error) {
    console.error("Error al guardar demografía:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todas las demografías
const listar = async (req, res) => {
  try {
    const demografias = await CustomerDemographics.find();

    return res.status(200).json({
      status: "success",
      message: "Demografías encontradas",
      data: demografias
    });
  } catch (error) {
    console.error("Error al listar demografías:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar demografía por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const demografia = await CustomerDemographics.findById(id);

    if (!demografia) {
      return res.status(404).json({
        status: "error",
        message: "Demografía no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Demografía encontrada",
      data: demografia
    });
  } catch (error) {
    console.error("Error al buscar demografía:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar demografía
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const demografiaActualizada = await CustomerDemographics.findByIdAndUpdate(id, actualizacion, { new: true });

    if (!demografiaActualizada) {
      return res.status(404).json({
        status: "error",
        message: "Demografía no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Demografía actualizada exitosamente",
      data: demografiaActualizada
    });
  } catch (error) {
    console.error("Error al actualizar demografía:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar demografía
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const demografiaEliminada = await CustomerDemographics.findByIdAndDelete(id);

    if (!demografiaEliminada) {
      return res.status(404).json({
        status: "error",
        message: "Demografía no encontrada"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Demografía eliminada exitosamente",
      data: demografiaEliminada
    });
  } catch (error) {
    console.error("Error al eliminar demografía:", error);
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
