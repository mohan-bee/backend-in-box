const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  }, 
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  endpoints: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Endpoint"
  }]
}, 
{timestamps: true},
);

module.exports = mongoose.model("Project", projectSchema);