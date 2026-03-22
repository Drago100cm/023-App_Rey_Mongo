const {Schema, model} = require('mongoose');
const order_details = new Schema({
  OrderDetailID: { type: Number, required: true, unique: true },
  OrderID: { type: Schema.Types.ObjectId, ref: "Order", required: true },
  ProductID: { type: Schema.Types.ObjectId, ref: "Product", required: true },
  UnitPrice: { type: Number, required: true, default: 0.0 },
  Quantity: { type: Number, required: true, default: 1 },
  Discount: { type: Number, required: true, default: 0 }
});

// match actual MySQL table name with space if necessary
module.exports = model("OrderDetail", order_details, "orderdetails");