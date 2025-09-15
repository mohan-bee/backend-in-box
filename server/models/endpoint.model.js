const mongoose = require("mongoose");

const endpointSchema = new mongoose.Schema({
  path: String,
  methods: {
    type: String,
    enum: ['GET', 'POST', 'PUT', 'DELETE'] 
  },
  schema : {
    type: Map,
    of: String
  }
}, 
{timestamps: true},
);

module.exports = mongoose.model("Endpoint", endpointSchema);