
// controllers/vaccinationController.js

const Vaccination = require('../models/Vaccination');

// Create new vaccination record
exports.createVaccination = async (req, res) => {
  try {
    const vaccination = new Vaccination(req.body);
    const saved = await vaccination.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all vaccinations for a pet
exports.getVaccinationsByPetId = async (req, res) => {
  try {
    const records = await Vaccination.find({ petId: req.params.petId });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update vaccination
exports.updateVaccination = async (req, res) => {
  try {
    const updated = await Vaccination.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete vaccination
exports.deleteVaccination = async (req, res) => {
  try {
    await Vaccination.findByIdAndDelete(req.params.id);
    res.json({ message: 'Vaccination deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};