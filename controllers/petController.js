const Pet = require("../models/Pet");

// GET all pets
exports.getAllPets = async (req, res) => {
  try {
    const pets = await Pet.find(); // No owner filter
    res.json(pets);
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
};

// POST a new pet
exports.createPet = async (req, res) => {
  try {
    const newPet = new Pet(req.body);
    await newPet.save();
    res.status(201).json(newPet);
  } catch (error) {
    res.status(400).json({ error: "Failed to create pet" });
  }
};

// DELETE pet by ID
exports.deletePet = async (req, res) => {
  try {
    await Pet.findByIdAndDelete(req.params.id);
    res.json({ message: "Pet deleted" });
  } catch (error) {
    res.status(400).json({ error: "Failed to delete pet" });
  }
};