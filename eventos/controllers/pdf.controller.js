// Importa la librería para generar PDFs

// Importa el modelo de proveedores
const Supplier = require("../models/Supplier.models");
const PDFDocument = require("pdfkit");

// Función principal para generar el PDF
const generarPDF = async (req, res) => {
  try {
    // ================= VALIDACIÓN =================

    // Convierte el parámetro supplierId a número
    const supplierId = Number(req.params.supplierId);

    // Verifica que sea un número válido
    if (!supplierId || isNaN(supplierId)) {
      return res.status(400).json({ message: "SupplierID inválido" });
    }

    // ================= CONSULTA BD =================

    // Busca el proveedor en la base de datos
    const proveedor = await Supplier.findOne({ SupplierID: supplierId });

    // Si no existe, devuelve error 404
    if (!proveedor) {
      return res.status(404).json({ message: "Proveedor no encontrado" });
    }

    // ================= DATOS DEL REQUEST =================

    // Obtiene los productos enviados en el body (si no hay, usa array vacío)
    const productos = Array.isArray(req.body.productos)
      ? req.body.productos
      : [];

    // Obtiene la fecha de entrega o usa un valor por defecto
    const fechaEntrega = req.body.fechaEntrega || "Por confirmar";

    // ================= CREACIÓN DEL PDF =================

    // Crea el documento PDF con margen y tamaño A4
    const doc = new PDFDocument({ margin: 50, size: "A4" });

    // Define los headers de la respuesta para descargar el PDF
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=Solicitud_${proveedor.CompanyName}.pdf`
    );

    // Conecta el PDF al response (stream)
    doc.pipe(res);

    // ================= HEADER =================

    // Título principal
    doc
      .font("Helvetica-Bold")
      .fontSize(22)
      .fillColor("#1a472a")
      .text("SOLICITUD DE COMPRA", {
        align: "center",
      });

    doc.moveDown(0.5);

    // Subtítulo
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor("#555")
      .text("Solicitud de cotización a proveedor", {
        align: "center",
      });

    doc.moveDown();

    // Línea decorativa
    doc
      .strokeColor("#1a472a")
      .lineWidth(1)
      .moveTo(50, doc.y)
      .lineTo(550, doc.y)
      .stroke();

    doc.moveDown(1.5);

    // ================= INFORMACIÓN DEL PROVEEDOR =================

    // Título sección proveedor
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#1a472a")
      .text("Proveedor:");

    doc.moveDown(0.5);

    // Datos del proveedor
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor("#000")
      .text(`Empresa: ${proveedor.CompanyName}`)
      .text(`Contacto: ${proveedor.ContactName || "N/A"}`)
      .text(`Teléfono: ${proveedor.Phone || "N/A"}`);

    doc.moveDown(1);

    // ================= MENSAJE =================

    // Saludo
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor("#333")
      .text("Estimado proveedor:", {
        align: "left",
      });

    doc.moveDown(0.5);

    // Texto justificado (usa width para controlar el bloque)
    doc.text(
      "Por medio de la presente solicitamos la cotización de los siguientes productos. Agradecemos nos confirme disponibilidad y fecha de entrega.",
      {
        width: 500,
        align: "justify",
      }
    );

    doc.moveDown(1.5);

    // ================= TABLA DE PRODUCTOS =================

    // Título de la tabla
    doc
      .font("Helvetica-Bold")
      .fontSize(11)
      .fillColor("#1a472a")
      .text("Productos solicitados");

    doc.moveDown(0.5);

    // Posición vertical inicial
    let y = doc.y;

    // Encabezado de la tabla (fondo verde)
    doc
      .rect(50, y, 500, 25)
      .fill("#1a472a");

    // Texto del encabezado
    doc
      .fillColor("white")
      .fontSize(10)
      .text("Producto", 60, y + 8)
      .text("Cantidad", 400, y + 8);

    y += 25;

    // Filas de productos
    doc.fillColor("#000").font("Helvetica");

    productos.forEach((p, i) => {
      // Alterna color de fondo (efecto zebra)
      if (i % 2 === 0) {
        doc.rect(50, y, 500, 25).fill("#f5f5f5");
        doc.fillColor("#000");
      }

      // Datos de cada producto
      doc
        .text(p.nombre || "Sin nombre", 60, y + 8)
        .text(p.cantidad || 1, 420, y + 8);

      y += 25;
    });

    // Si no hay productos
    if (productos.length === 0) {
      doc.text("No se especificaron productos", 60, y + 10);
    }

    doc.moveDown(2);

    // ================= FECHA =================

    // Muestra la fecha requerida
    doc
      .font("Helvetica")
      .fontSize(10)
      .text(`Fecha requerida: ${fechaEntrega}`);

    doc.moveDown(3);

    // ================= FIRMA =================

    // Línea de firma
    doc
      .moveTo(100, doc.y)
      .lineTo(250, doc.y)
      .stroke();

    // Texto debajo de la firma
    doc.text("Firma solicitante", 100, doc.y + 5);

    // Finaliza el documento PDF
    doc.end();

  } catch (error) {
    // ================= MANEJO DE ERRORES =================

    console.error(error);

    res.status(500).json({
      message: "Error generando PDF",
      error: error.message,
    });
  }
};

// Exporta la función para usarla en rutas
module.exports = { generarPDF };