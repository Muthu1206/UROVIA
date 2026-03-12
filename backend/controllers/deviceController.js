const Device = require('../models/Device');

// @desc    Connect a device to user
// @route   POST /api/device/connect
exports.connectDevice = async (req, res) => {
  try {
    const { deviceId } = req.body;

    let device = await Device.findOne({ deviceId });

    if (device) {
      // Update existing device connection
      device.userId = req.userId;
      device.lastConnected = new Date();
      device.batteryLevel = req.body.batteryLevel || device.batteryLevel;
      device.signalStrength = req.body.signalStrength || device.signalStrength;
    } else {
      // Register new device
      device = new Device({
        deviceId,
        userId: req.userId,
        batteryLevel: req.body.batteryLevel || 100,
        signalStrength: req.body.signalStrength || -40
      });
    }

    await device.save();

    res.json({
      message: 'Device connected successfully',
      device
    });
  } catch (error) {
    console.error('Connect device error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get device status
// @route   GET /api/device/status
exports.getDeviceStatus = async (req, res) => {
  try {
    const device = await Device.findOne({ userId: req.userId }).sort({ lastConnected: -1 });

    if (!device) {
      return res.json({
        connected: false,
        message: 'No device connected'
      });
    }

    res.json({
      connected: true,
      device
    });
  } catch (error) {
    console.error('Device status error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};
