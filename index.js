const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors()); // Enable requests from any origin (good for dev)
app.use(express.json()); // Parse JSON bodies

// Test route
app.get('/api/test', (req, res) => {
  res.send('✅ PetCareCompanion Backend is running!');
});

// ✅ Import Routes
const petRoutes = require('./routes/petRoutes');
const reminderRoutes = require('./routes/reminderRoutes');
const communityRoutes = require('./routes/communityRoutes');
const weightRoutes = require("./routes/weightRoutes");
const vaccineRoutes = require('./routes/vaccinationRoutes');
const vetVisitRoutes = require("./routes/vetVisitRoutes");

// ✅ Use Routes
app.use('/api/pets', petRoutes);
app.use('/api/reminders', reminderRoutes);
app.use('/api/community', communityRoutes);
app.use("/api/weights", weightRoutes);
app.use('/api/vaccinations', vaccineRoutes);
app.use("/api/vetvisits", vetVisitRoutes);

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB connected');
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
})
.catch((err) => console.error('❌ MongoDB connection error:', err));