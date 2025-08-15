const VetVisit = require('../models/VetVisit');

exports.addVetVisit = async (req, res) => {
  try {
    const { petName, date, notes } = req.body;
    const newVisit = new VetVisit({ petName, date, notes });
    await newVisit.save();
    res.status(201).json(newVisit);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add vet visit' });
  }
};

exports.getVetVisits = async (req, res) => {
  try {
    const visits = await VetVisit.find().sort({ createdAt: -1 });
    res.json(visits);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch vet visits' });
  }
};