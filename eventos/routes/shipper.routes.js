const express = require("express");
const router = express.Router();
const shipperController = require("../controllers/shipper.controller");

router.post("/guardar", shipperController.guardar);
router.get("/listar", shipperController.listar);
router.get("/buscarid/:id", shipperController.buscarPorId);
router.patch("/actualizar/:id", shipperController.actualizar);
router.delete("/eliminar/:id", shipperController.eliminar);

module.exports = router;
