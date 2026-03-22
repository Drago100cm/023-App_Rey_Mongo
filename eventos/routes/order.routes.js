const express = require("express");
const router = express.Router();
const orderController = require("../controllers/order.controller");

router.post("/guardar", orderController.guardar);
router.get("/listar", orderController.listar);
router.get("/buscarid/:id", orderController.buscarPorId);
router.patch("/actualizar/:id", orderController.actualizar);
router.delete("/eliminar/:id", orderController.eliminar);

module.exports = router;
