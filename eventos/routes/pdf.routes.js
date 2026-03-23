const express = require("express");
const router = express.Router();


const { generarPDF } = require("../controllers/pdf.controller");

router.post("/:supplierId", generarPDF);

module.exports = router;