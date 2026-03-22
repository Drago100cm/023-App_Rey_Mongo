const Shipper = require("../models/Shipper.models");

// Guardar un nuevo transportista
const guardar = async (req, res) => {
  try {
    const { CompanyName, Phone } = req.body;

    if (!CompanyName) {
      return res.status(400).json({
        status: "error",
        message: "CompanyName es obligatorio"
      });
    }

    const nuevoTransportista = new Shipper({
      CompanyName,
      Phone
    });

    const transportistaGuardado = await nuevoTransportista.save();

    return res.status(201).json({
      status: "success",
      message: "Transportista guardado exitosamente",
      data: transportistaGuardado
    });
  } catch (error) {
    console.error("Error al guardar transportista:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todos los transportistas
const listar = async (req, res) => {
  try {
    const transportistas = await Shipper.find();

    return res.status(200).json({
      status: "success",
      message: "Transportistas encontrados",
      data: transportistas
    });
  } catch (error) {
    console.error("Error al listar transportistas:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar transportista por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const transportista = await Shipper.findById(id);

    if (!transportista) {
      return res.status(404).json({
        status: "error",
        message: "Transportista no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Transportista encontrado",
      data: transportista
    });
  } catch (error) {
    console.error("Error al buscar transportista:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar transportista
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const transportistaActualizado = await Shipper.findByIdAndUpdate(id, actualizacion, { new: true });

    if (!transportistaActualizado) {
      return res.status(404).json({
        status: "error",
        message: "Transportista no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Transportista actualizado exitosamente",
      data: transportistaActualizado
    });
  } catch (error) {
    console.error("Error al actualizar transportista:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar transportista
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const transportistaEliminado = await Shipper.findByIdAndDelete(id);

    if (!transportistaEliminado) {
      return res.status(404).json({
        status: "error",
        message: "Transportista no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Transportista eliminado exitosamente",
      data: transportistaEliminado
    });
  } catch (error) {
    console.error("Error al eliminar transportista:", error);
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
