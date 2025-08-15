const express = require("express");
const router = express.Router();
const reminderController = require("../controllers/reminderController");

router.get("/:userId", reminderController.getRemindersByUser);
router.post("/", reminderController.createReminder);
router.delete("/:id", reminderController.deleteReminder);

module.exports = router;