const PDFDocument = require("pdfkit");

exports.generarPDF = (solicitud, supplier, res) => {
  const doc = new PDFDocument();

  res.setHeader("Content-Type", "application/pdf");
  doc.pipe(res);

  doc.fontSize(18).text("SOLICITUD DE COMPRA", { align: "center" });

  doc.moveDown();
  doc.text(`Proveedor: ${supplier.CompanyName}`);
  doc.text(`Contacto: ${supplier.ContactName || "N/A"}`);

  doc.moveDown();
  doc.text(`Folio: ${solicitud.folio}`);
  doc.text(`Fecha: ${new Date().toLocaleDateString()}`);

  doc.moveDown();
  doc.text("DESCRIPCION | CANT | P.UNIT | TOTAL");

  solicitud.productos.forEach(p => {
    doc.text(`${p.descripcion} | ${p.cantidad} | ${p.precio} | ${p.total}`);
  });

  doc.moveDown();
  doc.text(`Subtotal: ${solicitud.subtotal}`);
  doc.text(`Total: ${solicitud.total}`);

  doc.end();
};