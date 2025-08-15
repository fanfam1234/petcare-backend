// backend/routes/weights.js
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// Define Weight schema
const WeightSchema = new mongoose.Schema({
  petName: { type: String, required: true },
  weight: { type: Number, required: true },
  date: { type: Date, default: Date.now },
});

const Weight = mongoose.model("Weight", WeightSchema);

// GET all weights
router.get("/", async (req, res) => {
  try {
    const weights = await Weight.find().sort({ date: -1 });
    res.json(weights);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch weights" });
  }
});

// POST new weight
router.post("/", async (req, res) => {
  try {
    const { petName, weight, date } = req.body;
    const newWeight = new Weight({ petName, weight, date });
    await newWeight.save();
    res.json(newWeight);
  } catch (err) {
    res.status(500).json({ error: "Failed to save weight" });
  }
});

module.exports = router;