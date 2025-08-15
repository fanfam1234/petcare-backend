const mongoose = require('mongoose');

const vetVisitSchema = new mongoose.Schema({
  petName: { type: String, required: true },
  date: { type: String, required: true }, // Stored as text since user will type date
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('VetVisit', vetVisitSchema);