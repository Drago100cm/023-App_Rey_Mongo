const {Schema, model} = require('mongoose');
const ProductSchema = new Schema({
  ProductID: { type: Number, required: true, unique: true },
  ProductName: { type: String, required: true, maxlength: 40, index: true },
  SupplierID: { type: Schema.Types.ObjectId, ref: "Supplier" },
  CategoryID: { type: Schema.Types.ObjectId, ref: "Category" },
  QuantityPerUnit: {type:String, default: null},
  UnitPrice: { type: Number, default: 0.0 },
  UnitsInStock: { type: Number, default: 0 },
  UnitsOnOrder: { type: Number, default: 0 },
  ReorderLevel: { type: Number, default: 0 },
  Discontinued: { type: Boolean, default: false }
});

module.exports = model("Product", ProductSchema, "products");