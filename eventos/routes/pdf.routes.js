const express = require("express");
const router = express.Router();
const { generarPDF } = require("../controllers/pdf.controller");

// 👇 IMPORTANTE: usar supplierId (no _id)
router.post("/:supplierId", generarPDF);

module.exports = router;