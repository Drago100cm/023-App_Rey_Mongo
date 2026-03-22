const express = require("express");
const router = express.Router();
const territoryController = require("../controllers/territory.controller");

router.post("/guardar", territoryController.guardar);
router.get("/listar", territoryController.listar);
router.get("/buscarid/:id", territoryController.buscarPorId);
router.patch("/actualizar/:id", territoryController.actualizar);
router.delete("/eliminar/:id", territoryController.eliminar);

module.exports = router;
