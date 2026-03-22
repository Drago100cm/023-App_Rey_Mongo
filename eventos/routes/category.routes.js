const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/category.controller");

router.post("/guardar", categoryController.guardar);
router.get("/listar", categoryController.listar);
router.get("/buscarid/:id", categoryController.buscarPorId);
router.patch("/actualizar/:id", categoryController.actualizar);
router.delete("/eliminar/:id", categoryController.eliminar);

module.exports = router;
