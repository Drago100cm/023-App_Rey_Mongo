const {Schema, model} = require('mongoose');

const RegionSchema = new Schema({
  RegionID: { type: Number, required: true, unique: true },
  RegionName: { type: String, required: true, unique: true, maxlength: 50 },
  RegionDescription: { type: String, required: true, maxlength: 50 }
});

module.exports = model("Region", RegionSchema, "region");