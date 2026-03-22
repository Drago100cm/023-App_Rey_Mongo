const express = require("express");
const router = express.Router();
const regionController = require("../controllers/region.controller");

router.post("/guardar", regionController.guardar);
router.get("/listar", regionController.listar);
router.get("/buscarid/:id", regionController.buscarPorId);
router.patch("/actualizar/:id", regionController.actualizar);
router.delete("/eliminar/:id", regionController.eliminar);

module.exports = router;
