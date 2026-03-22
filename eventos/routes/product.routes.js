const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");

router.post("/guardar", productController.guardar);
router.get("/listar", productController.listar);
router.get("/buscarid/:id", productController.buscarPorId);
router.patch("/actualizar/:id", productController.actualizar);
router.delete("/eliminar/:id", productController.eliminar);

module.exports = router;
