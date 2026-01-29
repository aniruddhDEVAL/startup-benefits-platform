const express = require('express');
const router = express.Router();
const { getAllDeals, getDealById, createDeal } = require('../controllers/dealController');

// Public routes
router.get('/', getAllDeals);
router.get('/:id', getDealById);
router.post('/', createDeal); // Should be protected in real app, keeping open for seeding

module.exports = router;
