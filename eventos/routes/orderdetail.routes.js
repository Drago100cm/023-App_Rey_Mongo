const express = require("express");
const router = express.Router();
const orderdetailController = require("../controllers/orderdetail.controller");

router.post("/guardar", orderdetailController.guardar);
router.get("/listar", orderdetailController.listar);
router.get("/buscarid/:id", orderdetailController.buscarPorId);
router.patch("/actualizar/:id", orderdetailController.actualizar);
router.delete("/eliminar/:id", orderdetailController.eliminar);

module.exports = router;
