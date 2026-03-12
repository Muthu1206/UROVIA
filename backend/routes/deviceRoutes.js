const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const deviceController = require('../controllers/deviceController');

// POST /api/device/connect
router.post('/connect', auth, deviceController.connectDevice);

// GET /api/device/status
router.get('/status', auth, deviceController.getDeviceStatus);

module.exports = router;
