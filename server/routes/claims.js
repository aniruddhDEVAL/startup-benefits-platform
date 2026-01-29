const express = require('express');
const router = express.Router();
const { createClaim, getMyClaims } = require('../controllers/claimController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, createClaim);
router.get('/my', auth, getMyClaims);

module.exports = router;
