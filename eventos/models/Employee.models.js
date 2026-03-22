const {Schema, model} = require('mongoose');

const EmployeeSchema = new Schema({
  EmployeeID: { type: Number, unique: true },
  LastName: { type: String, required: true, maxlength: 20, index: true },
  FirstName: { type: String, required: true, maxlength: 10 },
  Title: String,
  TitleOfCourtesy: String,
  BirthDate: Date,
  HireDate: Date,
  Address: String,
  City: String,
  Region: String,
  PostalCode: String,
  Country: String,
  HomePhone: String,
  Extension: String,
  Photo: Buffer,
  Notes: String,
  ReportsTo: {type: Number},
  PhotoPath: String
});

module.exports = model("Employee", EmployeeSchema, "employees");