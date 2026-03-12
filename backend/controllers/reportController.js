const TestResult = require('../models/TestResult');
const User = require('../models/User');

// @desc    Generate a JSON report for the user
// @route   GET /api/report/generate
exports.generateReport = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const results = await TestResult.find({ userId: req.userId })
      .sort({ timestamp: -1 })
      .limit(20);

    if (!results.length) {
      return res.json({ message: 'No test results available for report generation' });
    }

    const report = {
      title: 'UROVIA Health Screening Report',
      disclaimer: 'This system is intended for preventive screening only and does not provide medical diagnosis.',
      generatedAt: new Date().toISOString(),
      patient: {
        name: user.name,
        age: user.age,
        gender: user.gender
      },
      summary: {
        totalTests: results.length,
        latestTest: results[0],
        normalCount: results.filter(r => r.status === 'Normal').length,
        cautionCount: results.filter(r => r.status === 'Caution').length,
        referCount: results.filter(r => r.status === 'Refer').length,
        averagePh: +(results.reduce((sum, r) => sum + r.ph, 0) / results.length).toFixed(2)
      },
      results: results.map(r => ({
        date: r.timestamp,
        ph: r.ph,
        turbidity: r.turbidity,
        temperature: r.temperature,
        color: r.color,
        status: r.status
      }))
    };

    res.json({ report });
  } catch (error) {
    console.error('Generate report error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};
