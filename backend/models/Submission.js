const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  timestamp: {
    type: Date,
    default: Date.now,
  },
  workerName: {
    type: String,
    required: true,
  },
  assessmentData: {
    type: Map,
    of: String, // skillId: level (None, Beginner, etc.)
    required: true,
  },
  results: {
    level: Number,
    pay: Number,
    region: String,
    totalSkills: Number,
    proficientSkills: Number,
    requiredSkills: Number,
  },
});

module.exports = mongoose.model("Submission", submissionSchema);
