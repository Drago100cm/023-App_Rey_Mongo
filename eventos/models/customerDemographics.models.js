const {Schema, model} = require('mongoose');

const CustomerDemographicsSchema = new Schema({
  CustomerTypeID: { type: String,required: true, unique: true, maxlength: 10 },
  CustomerDesc: {type:String, default: null}
});

module.exports = model("CustomerDemographics", CustomerDemographicsSchema, "customerdemographics");