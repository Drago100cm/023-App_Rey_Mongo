const Employee = require("../models/Employee.models");

// Guardar un nuevo empleado
const guardar = async (req, res) => {
  try {
    const { LastName, FirstName, Title, TitleOfCourtesy, BirthDate, HireDate, Address, City, Region, PostalCode, Country, HomePhone, Extension, Photo, Notes, ReportsTo, PhotoPath } = req.body;

    if (!LastName || !FirstName) {
      return res.status(400).json({
        status: "error",
        message: "El nombre y apellido son obligatorios"
      });
    }

    const nuevoEmpleado = new Employee({
      LastName,
      FirstName,
      Title,
      TitleOfCourtesy,
      BirthDate,
      HireDate,
      Address,
      City,
      Region,
      PostalCode,
      Country,
      HomePhone,
      Extension,
      Photo,
      Notes,
      ReportsTo,
      PhotoPath
    });

    const empleadoGuardado = await nuevoEmpleado.save();

    return res.status(201).json({
      status: "success",
      message: "Empleado guardado exitosamente",
      data: empleadoGuardado
    });
  } catch (error) {
    console.error("Error al guardar empleado:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Listar todos los empleados
const listar = async (req, res) => {
  try {
    const empleados = await Employee.find().populate("ReportsTo");

    return res.status(200).json({
      status: "success",
      message: "Empleados encontrados",
      data: empleados
    });
  } catch (error) {
    console.error("Error al listar empleados:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Buscar empleado por ID
const buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const empleado = await Employee.findById(id).populate("ReportsTo");

    if (!empleado) {
      return res.status(404).json({
        status: "error",
        message: "Empleado no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Empleado encontrado",
      data: empleado
    });
  } catch (error) {
    console.error("Error al buscar empleado:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Actualizar empleado
const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    const empleadoActualizado = await Employee.findByIdAndUpdate(id, actualizacion, { new: true }).populate("ReportsTo");

    if (!empleadoActualizado) {
      return res.status(404).json({
        status: "error",
        message: "Empleado no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Empleado actualizado exitosamente",
      data: empleadoActualizado
    });
  } catch (error) {
    console.error("Error al actualizar empleado:", error);
    return res.status(500).json({
      status: "error",
      message: "Error en el servidor",
      error: error.message
    });
  }
};

// Eliminar empleado
const eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const empleadoEliminado = await Employee.findByIdAndDelete(id);

    if (!empleadoEliminado) {
      return res.status(404).json({
        status: "error",
        message: "Empleado no encontrado"
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Empleado eliminado exitosamente",
      data: empleadoEliminado
    });
  } catch (error) {
    console.error("Error al eliminar empleado:", error);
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
