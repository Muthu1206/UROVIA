const mongoose = require('mongoose');

const testResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  deviceId: {
    type: String,
    required: true
  },
  ph: {
    type: Number,
    required: true,
    min: 0,
    max: 14
  },
  turbidity: {
    type: Number,
    required: true
  },
  temperature: {
    type: Number,
    required: true
  },
  color: {
    type: String,
    required: true,
    enum: ['clear', 'light_yellow', 'yellow', 'dark_yellow', 'amber', 'brown', 'red', 'orange']
  },
  status: {
    type: String,
    enum: ['Normal', 'Caution', 'Refer'],
    default: 'Normal'
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('TestResult', testResultSchema);
