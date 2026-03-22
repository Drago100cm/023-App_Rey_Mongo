const {Schema, model} = require('mongoose');

const OrderSchema = new Schema({
  OrderID: { type: Number, unique: true },
  CustomerID: { type: String },
  EmployeeID: { type: Number },
  OrderDate: { type: Date, default: Date.now },
  RequiredDate: { type: Date },
  ShippedDate: { type: Date },
  ShipVia: { type: Schema.Types.ObjectId, ref: "Shipper" },
  Freight: { type: Number, default: 0.0 },
  ShipName: { type: String },
  ShipAddress: { type: String },
  ShipCity: { type: String },
  ShipRegion: { type: String },
  ShipPostalCode: { type: String },
  ShipCountry: { type: String }
});

module.exports = model("Order", OrderSchema, "orders");