const express = require("express");
const router = express.Router();
const employeeterritoryController = require("../controllers/employeeterritory.controller");

router.post("/guardar", employeeterritoryController.guardar);
router.get("/listar", employeeterritoryController.listar);
router.get("/buscarid/:id", employeeterritoryController.buscarPorId);
router.patch("/actualizar/:id", employeeterritoryController.actualizar);
router.delete("/eliminar/:id", employeeterritoryController.eliminar);

module.exports = router;
