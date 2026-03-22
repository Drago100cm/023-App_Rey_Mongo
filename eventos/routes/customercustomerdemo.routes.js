const express = require("express");
const router = express.Router();
const customercustomerdemoController = require("../controllers/customercustomerdemo.controller");

router.post("/guardar", customercustomerdemoController.guardar);
router.get("/listar", customercustomerdemoController.listar);
router.get("/buscarid/:id", customercustomerdemoController.buscarPorId);
router.patch("/actualizar/:id", customercustomerdemoController.actualizar);
router.delete("/eliminar/:id", customercustomerdemoController.eliminar);

module.exports = router;
