const {Schema, model} = require('mongoose');

const TerritorySchema = new Schema({
  TerritoryID: { type: Number, required: true, unique: true },
  TerritoryDescription: { type: String, required: true, maxlength: 50 },
  RegionID: { type: Schema.Types.ObjectId, ref: "Region", required: true }
});

module.exports = model("Territory", TerritorySchema, "territories");