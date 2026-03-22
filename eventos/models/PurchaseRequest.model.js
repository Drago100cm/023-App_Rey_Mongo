const { Schema, model } = require('mongoose');

const PurchaseRequestSchema = new Schema({
  folio: {
    type: String,
    unique: true
  },

  supplier: {
    type: Schema.Types.ObjectId,
    ref: "Supplier",
    required: true
  },

  fecha: {
    type: Date,
    default: Date.now
  },

  area: {
    type: String,
    default: "Área de Compras"
  },

  fechaRequerida: {
    type: Date,
    default: null
  },

  productos: [
    {
      producto: { type: String },
      descripcion: String,
      cantidad: Number,
      precio: Number,
      total: Number
    }
  ],

  subtotal: Number,
  total: Number,

  estado: {
    type: String,
    enum: ["pendiente", "aprobado", "rechazado"],
    default: "pendiente"
  }
}, { timestamps: true });

module.exports = model("PurchaseRequest", PurchaseRequestSchema);