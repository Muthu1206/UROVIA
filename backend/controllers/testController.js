const TestResult = require('../models/TestResult');
const { generateAdvice, determineStatus } = require('../services/adviceEngine');

// @desc    Start a test (simulated – in production ESP32 sends data)
// @route   POST /api/test/start
exports.startTest = async (req, res) => {
  try {
    res.json({
      message: 'Test started',
      status: 'scanning',
      steps: ['Scanning device', 'Collecting sensor data', 'Processing results']
    });
  } catch (error) {
    console.error('Start test error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Submit test result from device
// @route   POST /api/test/result
exports.submitResult = async (req, res) => {
  try {
    const { deviceId, ph, turbidity, temperature, color } = req.body;

    const status = determineStatus({ ph, turbidity, temperature, color });

    const testResult = new TestResult({
      userId: req.userId,
      deviceId,
      ph,
      turbidity,
      temperature,
      color,
      status,
      timestamp: new Date()
    });

    await testResult.save();

    const advice = generateAdvice({ ph, turbidity, temperature, color, status });

    res.status(201).json({
      message: 'Test result saved',
      result: testResult,
      advice
    });
  } catch (error) {
    console.error('Submit result error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get test history
// @route   GET /api/test/history
exports.getHistory = async (req, res) => {
  try {
    const results = await TestResult.find({ userId: req.userId })
      .sort({ timestamp: -1 })
      .limit(50);

    res.json({ results });
  } catch (error) {
    console.error('Get history error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};
