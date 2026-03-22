const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplier.controller");

router.post("/guardar", supplierController.guardar);
router.get("/listar", supplierController.listar);
router.get("/buscarid/:id", supplierController.buscarPorId);
router.patch("/actualizar/:id", supplierController.actualizar);
router.delete("/eliminar/:id", supplierController.eliminar);

module.exports = router;
