
const mongoose = require('mongoose');

const vaccinationSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  petId: {
    type: String,
    required: true
  },
  vaccineName: {
    type: String,
    required: true
  },
  dateAdministered: {
    type: Date,
    required: true
  },
  nextDueDate: {
    type: Date
  },
  notes: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Vaccination', vaccinationSchema);