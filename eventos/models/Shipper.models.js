const {Schema, model} = require('mongoose');

const ShipperSchema = new Schema({
  ShipperID: { type: Number, required: true, unique: true },
  CompanyName: { type: String, required: true, maxlength: 40 },
  Phone: { type: String, maxlength: 10 }
});

module.exports = model("Shipper", ShipperSchema, "shippers");