const {Schema, model} = require('mongoose');

const CustomerSchema = new Schema({
  CustomerID: { type: String, unique: true, maxlength: 5 },
  CompanyName: { type: String, required: true, maxlength: 40, index: true },
  ContactName: { type: String, maxlength: 30 },
  ContactTitle: { type: String, maxlength: 30 },
  Address: {type:String, default: null},
  City: { type: String, maxlength: 15, index: true },
  Region: { type: String, maxlength: 15, index: true },
  PostalCode: { type: String, maxlength: 10, index: true },
  Country: { type: String, maxlength: 15 },
  Phone: { type: String, maxlength: 24 },
  Fax: { type: String, maxlength: 24 }
});

module.exports = model("Customer", CustomerSchema, "customers");