const {Schema, model} = require('mongoose');

const EmployeeTerritorySchema = new Schema({
  EmployeeTerritoryID: { type: Number, required: true, unique: true },
  EmployeeID: { type: Schema.Types.ObjectId, ref: "Employee", required: true },
  TerritoryID: { type: Schema.Types.ObjectId, ref: "Territory", required: true }
});

EmployeeTerritorySchema.index({ EmployeeID: 1, TerritoryID: 1 }, { unique: true });

module.exports = model("EmployeeTerritory", EmployeeTerritorySchema, "employeeterritories");