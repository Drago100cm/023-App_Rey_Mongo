const express = require("express");
const router = express.Router();
const customerdemographicsController = require("../controllers/customerdemographics.controller");

router.post("/guardar", customerdemographicsController.guardar);
router.get("/listar", customerdemographicsController.listar);
router.get("/buscarid/:id", customerdemographicsController.buscarPorId);
router.patch("/actualizar/:id", customerdemographicsController.actualizar);
router.delete("/eliminar/:id", customerdemographicsController.eliminar);

module.exports = router;
