const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: String,
  age: Number,
  weight: Number,
}, { timestamps: true });

module.exports = mongoose.model("Pet", petSchema);