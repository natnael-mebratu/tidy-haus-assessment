const mongoose = require("mongoose");

const configSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["pay-rates", "level-requirements", "skills-config"],
    required: true,
    unique: true,
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Config", configSchema);
