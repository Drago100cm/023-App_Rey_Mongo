const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employee.controller");

router.post("/guardar", employeeController.guardar);
router.get("/listar", employeeController.listar);
router.get("/buscarid/:id", employeeController.buscarPorId);
router.patch("/actualizar/:id", employeeController.actualizar);
router.delete("/eliminar/:id", employeeController.eliminar);

module.exports = router;
