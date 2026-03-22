const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customer.controller");

router.post("/guardar", customerController.guardar);
router.get("/listar", customerController.listar);
router.get("/buscarid/:id", customerController.buscarPorId);
router.patch("/actualizar/:id", customerController.actualizar);
router.delete("/eliminar/:id", customerController.eliminar);

module.exports = router;
