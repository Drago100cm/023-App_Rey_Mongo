const PDFDocument = require("pdfkit");
const Supplier = require("../models/Supplier.models");

const generarPDF = async (req, res) => {
  try {
    const supplierId = Number(req.params.supplierId);

    if (!supplierId || isNaN(supplierId)) {
      return res.status(400).json({ message: "SupplierID inválido" });
    }

    const proveedor = await Supplier.findOne({ SupplierID: supplierId });

    if (!proveedor) {
      return res.status(404).json({ message: "Proveedor no encontrado" });
    }

    const productos = Array.isArray(req.body.productos)
      ? req.body.productos
      : [];

    const fechaEntrega = req.body.fechaEntrega || "Por confirmar";

    const doc = new PDFDocument({ margin: 50, size: "A4" });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=Solicitud_${proveedor.CompanyName}.pdf`
    );

    doc.pipe(res);

    // ================= HEADER =================
    doc
      .font("Helvetica-Bold")
      .fontSize(22)
      .fillColor("#1a472a")
      .text("SOLICITUD DE COMPRA", {
        align: "center",
      });

    doc.moveDown(0.5);

    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor("#555")
      .text("Solicitud de cotización a proveedor", {
        align: "center",
      });

    doc.moveDown();

    doc
      .strokeColor("#1a472a")
      .lineWidth(1)
      .moveTo(50, doc.y)
      .lineTo(550, doc.y)
      .stroke();

    doc.moveDown(1.5);

    // ================= INFO PROVEEDOR =================
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#1a472a")
      .text("Proveedor:");

    doc.moveDown(0.5);

    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor("#000")
      .text(`Empresa: ${proveedor.CompanyName}`)
      .text(`Contacto: ${proveedor.ContactName || "N/A"}`)
      .text(`Teléfono: ${proveedor.Phone || "N/A"}`);

    doc.moveDown(1);

    // ================= MENSAJE (AQUÍ ESTÁ EL FIX) =================
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor("#333")
      .text(
        "Estimado proveedor:",
        {
          align: "left",
        }
      );

    doc.moveDown(0.5);

    // 🔥 IMPORTANTE: usar width + align
    doc.text(
      "Por medio de la presente solicitamos la cotización de los siguientes productos. Agradecemos nos confirme disponibilidad y fecha de entrega.",
      {
        width: 500,
        align: "justify",
      }
    );

    doc.moveDown(1.5);

    // ================= TABLA =================
    doc
      .font("Helvetica-Bold")
      .fontSize(11)
      .fillColor("#1a472a")
      .text("Productos solicitados");

    doc.moveDown(0.5);

    let y = doc.y;

    // Encabezado
    doc
      .rect(50, y, 500, 25)
      .fill("#1a472a");

    doc
      .fillColor("white")
      .fontSize(10)
      .text("Producto", 60, y + 8)
      .text("Cantidad", 400, y + 8);

    y += 25;

    // Filas
    doc.fillColor("#000").font("Helvetica");

    productos.forEach((p, i) => {
      if (i % 2 === 0) {
        doc.rect(50, y, 500, 25).fill("#f5f5f5");
        doc.fillColor("#000");
      }

      doc
        .text(p.nombre || "Sin nombre", 60, y + 8)
        .text(p.cantidad || 1, 420, y + 8);

      y += 25;
    });

    if (productos.length === 0) {
      doc.text("No se especificaron productos", 60, y + 10);
    }

    doc.moveDown(2);

    // ================= FECHA =================
    doc
      .font("Helvetica")
      .fontSize(10)
      .text(`Fecha requerida: ${fechaEntrega}`);

    doc.moveDown(3);

    // ================= FIRMA =================
    doc
      .moveTo(100, doc.y)
      .lineTo(250, doc.y)
      .stroke();

    doc.text("Firma solicitante", 100, doc.y + 5);

    doc.end();
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error generando PDF",
      error: error.message,
    });
  }
};

module.exports = { generarPDF };