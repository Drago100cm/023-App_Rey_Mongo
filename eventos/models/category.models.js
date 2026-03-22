const {Schema, model} = require('mongoose');

const CategorySchema = new Schema({
  CategoryID: { type: Number, required: true, unique: true },
  CategoryName: { type: String, required: true, index: true },
  Description: {type:String, default: null},
  Picture: {type:Buffer, default: null}
});

module.exports = model("Category", CategorySchema, "categories");