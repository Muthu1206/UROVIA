const TestResult = require('../models/TestResult');
const AdviceLog = require('../models/AdviceLog');
const { generateAdvice } = require('../services/adviceEngine');

// @desc    Get health advice based on latest test
// @route   GET /api/advice
exports.getAdvice = async (req, res) => {
  try {
    const latestTest = await TestResult.findOne({ userId: req.userId })
      .sort({ timestamp: -1 });

    if (!latestTest) {
      return res.json({
        advice: ['Complete your first test to receive personalized health advice.'],
        disclaimer: 'This system is intended for preventive screening only and does not provide medical diagnosis.'
      });
    }

    const advice = generateAdvice(latestTest);

    // Save advice log
    const adviceLog = new AdviceLog({
      userId: req.userId,
      adviceText: advice.join(' | '),
      date: new Date()
    });
    await adviceLog.save();

    res.json({
      advice,
      basedOn: {
        ph: latestTest.ph,
        status: latestTest.status,
        date: latestTest.timestamp
      },
      disclaimer: 'This system is intended for preventive screening only and does not provide medical diagnosis.'
    });
  } catch (error) {
    console.error('Get advice error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};
