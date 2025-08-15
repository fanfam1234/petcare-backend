// weightController.js
exports.addWeight = async (req, res) => {
  try {
    const { petName, weight, date } = req.body;
    
    if (!petName || !weight) {
      return res.status(400).json({ message: 'Pet name and weight are required' });
    }

    const weightEntry = new Weight({
      petName,
      weight,
      date: date || new Date()
    });

    const saved = await weightEntry.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};