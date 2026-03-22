const {Schema, model} = require('mongoose');

const CustomerCustomerDemoSchema = new Schema({
  CustomerID: {
      type: Schema.Types.ObjectId,
      ref: "Customer", required: true },
  CustomerTypeID: { 
     type: Schema.Types.ObjectId,
     ref: "CustomerDemographics", required: true }
});

// composite unique index
CustomerCustomerDemoSchema.index({ CustomerID: 1, CustomerTypeID: 1 }, { unique: true });

module.exports = model("CustomerCustomerDemo", CustomerCustomerDemoSchema, "customercustomerdemo");