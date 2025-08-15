const express = require('express');
const router = express.Router();
const { addVetVisit, getVetVisits } = require('../controllers/vetVisitController');

router.post('/', addVetVisit);
router.get('/', getVetVisits);

module.exports = router;