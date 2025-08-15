// routes/vaccinationRoutes.js

const express = require('express');
const router = express.Router();
const {
  createVaccination,
  getVaccinationsByPetId,
  updateVaccination,
  deleteVaccination
} = require('../controllers/vaccinationController');

// Routes
router.post('/', createVaccination);                          // POST /api/vaccinations
router.get('/:petid', getVaccinationsByPetId);            // GET  /api/vaccinations/:petid
router.put('/:id', updateVaccination);                        // PUT  /api/vaccinations/:id
router.delete('/:id', deleteVaccination);                     // DELETE /api/vaccinations/:id

module.exports = router;