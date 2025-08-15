const Reminder = require('../models/Reminder');

// Create a new reminder
exports.createReminder = async (req, res) => {
  try {
    const { title, datetime, userId } = req.body;

    if (!title || !datetime || !userId) {
      return res.status(400).json({ error: 'Title, datetime, and userId are required.' });
    }

    const newReminder = new Reminder({
      title,
      datetime,  // matches model
      userId,
    });

    await newReminder.save();
    res.status(201).json(newReminder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get reminders by userId
exports.getRemindersByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const reminders = await Reminder.find({ userId }).sort({ datetime: 1 });
    res.status(200).json(reminders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a reminder
exports.deleteReminder = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedReminder = await Reminder.findByIdAndDelete(id);
    if (!deletedReminder) {
      return res.status(404).json({ error: 'Reminder not found' });
    }
    res.status(200).json({ message: 'Reminder deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};