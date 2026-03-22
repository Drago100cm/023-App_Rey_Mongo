import jsPDF from "jspdf";

export const generateOrderPDF = (order, customerName, employeeName) => {

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 20;

  const colors = {
    primary: [41,128,185],
    secondary: [52,73,94],
    accent: [231,76,60],
    lightGray: [236,240,241],
    white: [255,255,255],
    black: [0,0,0]
  };

  const safe = (v) => v !== undefined && v !== null && v !== "" ? String(v) : "-";

  const formatDate = (date) => {
    if (!date) return "-";
    try {
      return new Date(date).toLocaleDateString("es-ES",{
        day:"2-digit",
        month:"long",
        year:"numeric"
      });
    } catch {
      return safe(date);
    }
  };

  const formatMoney = (value) => {
    const num = Number(value);
    if (isNaN(num)) return "$0.00";
    return `$${num.toFixed(2)}`;
  };

  const splitText = (text, maxWidth) => {
    return doc.splitTextToSize(safe(text), maxWidth);
  };

  // HEADER
  doc.setFillColor(...colors.primary);
  doc.rect(0,0,pageWidth,35,"F");

  doc.setTextColor(...colors.white);
  doc.setFontSize(24);
  doc.setFont("helvetica","bold");
  doc.text("ORDEN DE COMPRA",pageWidth/2,20,{align:"center"});

  doc.setFontSize(10);
  doc.setFont("helvetica","normal");
  doc.text("DOCUMENTO COMERCIAL",pageWidth/2,28,{align:"center"});

  doc.setTextColor(...colors.black);

  // INFO ORDEN
  const infoY = 45;

  doc.setFillColor(...colors.lightGray);
  doc.roundedRect(margin,infoY-5,80,12,2,2,"F");

  doc.setFontSize(10);
  doc.setFont("helvetica","bold");
  doc.text("Nº ORDEN:",margin+5,infoY);

  doc.setFontSize(12);
  doc.setTextColor(...colors.primary);
  doc.text(safe(order.OrderID),margin+45,infoY);

  doc.setTextColor(...colors.black);
  doc.setFontSize(10);
  doc.text("FECHA:",pageWidth-margin-60,infoY);

  doc.setFont("helvetica","normal");
  doc.text(formatDate(order.OrderDate),pageWidth-margin-30,infoY);

  doc.setDrawColor(...colors.primary);
  doc.line(margin,60,pageWidth-margin,60);

  // TITULO SECCION
  const drawSectionTitle = (title,y)=>{
    doc.setFillColor(...colors.secondary);
    doc.rect(margin,y-4,pageWidth-(margin*2),8,"F");

    doc.setTextColor(...colors.white);
    doc.setFont("helvetica","bold");
    doc.setFontSize(10);
    doc.text(title,margin+5,y);

    doc.setTextColor(...colors.black);
  };

  let yPos = 75;

  drawSectionTitle("INFORMACIÓN GENERAL",yPos);
  yPos += 12;

  // CLIENTE
  doc.setFillColor(...colors.lightGray);
  doc.roundedRect(margin,yPos-3,(pageWidth/2)-margin-5,20,2,2,"F");

  doc.setFontSize(9);
  doc.setFont("helvetica","bold");
  doc.setTextColor(...colors.secondary);
  doc.text("CLIENTE",margin+5,yPos+2);

  doc.setFont("helvetica","normal");
  doc.setTextColor(...colors.black);

  const cliente = splitText(customerName,70);
  doc.text(cliente,margin+5,yPos+10);

  // EMPLEADO
  doc.setFillColor(...colors.lightGray);
  doc.roundedRect(pageWidth/2+5,yPos-3,(pageWidth/2)-margin-5,20,2,2,"F");

  doc.setFont("helvetica","bold");
  doc.setTextColor(...colors.secondary);
  doc.text("EMPLEADO",pageWidth/2+10,yPos+2);

  doc.setFont("helvetica","normal");
  doc.setTextColor(...colors.black);

  const empleado = splitText(employeeName,70);
  doc.text(empleado,pageWidth/2+10,yPos+10);

  yPos += 25;

  // FLETE
  doc.setFillColor(...colors.lightGray);
  doc.roundedRect(margin,yPos-3,pageWidth-(margin*2),12,2,2,"F");

  doc.setFont("helvetica","bold");
  doc.setFontSize(9);
  doc.setTextColor(...colors.secondary);
  doc.text("FLETE",margin+5,yPos+2);

  doc.setFontSize(11);
  doc.setTextColor(...colors.accent);
  doc.text(formatMoney(order.Freight),margin+100,yPos+2);

  yPos += 15;

  // DIRECCION
  drawSectionTitle("DIRECCIÓN DE ENVÍO",yPos);
  yPos += 12;

  const address = [
    ["Nombre",order.ShipName],
    ["Dirección",order.ShipAddress],
    ["Ciudad",order.ShipCity],
    ["Región",order.ShipRegion],
    ["Código Postal",order.ShipPostalCode],
    ["País",order.ShipCountry]
  ];

  let col1Y = yPos;
  let col2Y = yPos;

  address.forEach((item,index)=>{

    const label = item[0];
    const value = safe(item[1]);

    const isLeft = index < 3;
    const x = isLeft ? margin : pageWidth/2+10;
    const y = isLeft ? col1Y : col2Y;

    doc.setFont("helvetica","bold");
    doc.setFontSize(9);
    doc.setTextColor(...colors.secondary);
    doc.text(label+":",x,y);

    doc.setFont("helvetica","normal");
    doc.setTextColor(...colors.black);

    const lines = splitText(value,45);
    doc.text(lines,x+35,y);

    if(isLeft){
      col1Y += lines.length * 6;
    }else{
      col2Y += lines.length * 6;
    }

  });

  // FOOTER
  const footerY = pageHeight-25;

  doc.setDrawColor(...colors.primary);
  doc.line(margin,footerY-5,pageWidth-margin,footerY-5);

  doc.setFontSize(7);
  doc.setTextColor(150);

  doc.text(
    "Documento válido como comprobante de compra",
    pageWidth/2,
    footerY,
    {align:"center"}
  );

  doc.text(
    "Generado electrónicamente - Sin firma requerida",
    pageWidth/2,
    footerY+4,
    {align:"center"}
  );

  const now = new Date();
  const generated = now.toLocaleDateString("es-ES")+" "+now.toLocaleTimeString("es-ES");

  doc.setFont("helvetica","italic");
  doc.text(`Generado: ${generated}`,pageWidth/2,footerY+8,{align:"center"});

  doc.save(`orden_${safe(order.OrderID)}.pdf`);
};