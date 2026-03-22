import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import suppliersService from "../../northwind/suppliers/service/suppliersService";
import { purchaseRequestService } from "../service/servicepdf";
import jsPDF from "jspdf";

const CreatePurchaseRequest = () => {
  const { supplierId } = useParams();

  const [supplier, setSupplier] = useState(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (supplierId) {
      loadSupplier();
    }
  }, [supplierId]);

  const loadSupplier = async () => {
    try {
      const data = await suppliersService.getById(supplierId);
      setSupplier(data);
    } catch (err) {
      console.error("Error cargando proveedor:", err);
    }
  };

  const handleAddItem = () => {
    setItems([
      ...items,
      { product: "", quantity: 1, price: 0 }
    ]);
  };

  const handleChangeItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const calculateTotal = () => {
    return items.reduce(
      (acc, item) => acc + item.quantity * item.price,
      0
    );
  };

  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Solicitud de Compra", 20, 20);

    doc.setFontSize(12);
    doc.text(`Proveedor: ${supplier?.CompanyName || ""}`, 20, 30);
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 20, 40);

    let y = 60;

    doc.text("Producto", 20, y);
    doc.text("Cantidad", 80, y);
    doc.text("Precio", 120, y);

    y += 10;

    items.forEach((item) => {
      doc.text(item.product, 20, y);
      doc.text(String(item.quantity), 80, y);
      doc.text(`$${item.price}`, 120, y);
      y += 10;
    });

    y += 10;
    doc.text(`TOTAL: $${calculateTotal()}`, 20, y);

    doc.save("solicitud_compra.pdf");
  };

  const handleSave = async () => {
    try {
      const payload = {
        supplier: supplierId,
        productos: items.map(item => ({
          producto: item.product,
          cantidad: Number(item.quantity),
          precio: Number(item.price),
          total: Number(item.quantity) * Number(item.price)
        })),
        subtotal: calculateTotal(),
        total: calculateTotal()
      };

      await purchaseRequestService.create(payload);

      generatePDF();

      alert("Solicitud guardada y PDF generado ✅");
    } catch (err) {
      console.error("Error al guardar:", err);
      alert("Error al guardar ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Crear Solicitud de Compra</h2>

      <h3>
        Proveedor: {supplier ? supplier.CompanyName : "Cargando..."}
      </h3>

      <button onClick={handleAddItem}>➕ Agregar producto</button>

      {items.map((item, index) => (
        <div key={index} style={{ marginTop: "10px" }}>
          <input
            placeholder="Producto"
            value={item.product}
            onChange={(e) =>
              handleChangeItem(index, "product", e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Cantidad"
            value={item.quantity}
            onChange={(e) =>
              handleChangeItem(index, "quantity", Number(e.target.value))
            }
          />

          <input
            type="number"
            placeholder="Precio"
            value={item.price}
            onChange={(e) =>
              handleChangeItem(index, "price", Number(e.target.value))
            }
          />
        </div>
      ))}

      <br />

      <h3>Total: ${calculateTotal()}</h3>

      <button onClick={handleSave}>
        💾 Guardar y generar PDF
      </button>
    </div>
  );
};

export default CreatePurchaseRequest;