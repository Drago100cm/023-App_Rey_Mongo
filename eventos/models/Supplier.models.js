const {Schema, model} = require('mongoose');

const SupplierSchema = new Schema({
  SupplierID: { type: Number, unique: true },
  CompanyName: { type: String, required: true, maxlength: 40, index: true },
  ContactName: {type:String, default: null},
  ContactTitle: {type:String, default: null},
  Address: {type:String, default: null},
  City: {type:String, default: null},
  Region: {type:String, default: null},
  PostalCode: {type:String, default: null},
  Country: {type:String, default: null},
  Phone: {type:String, default: null},
  Fax: {type:String, default: null},
  HomePage: {type:String, default: null}
});

module.exports = model("Supplier", SupplierSchema, "suppliers");