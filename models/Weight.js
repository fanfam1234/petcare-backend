const mongoose = require("mongoose");

const weightSchema = new mongoose.Schema({
  petName: { type: String, required: true },
  weight: { type: Number, required: true },
  date: { type: Date, required: true }
});

module.exports = mongoose.model("Weight", weightSchema);