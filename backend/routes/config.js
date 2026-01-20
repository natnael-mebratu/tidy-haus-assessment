const express = require("express");
const { body, validationResult } = require("express-validator");
const Config = require("../models/Config");
const auth = require("../middleware/auth");

const router = express.Router();

// @route   GET /api/config/:type
// @desc    Get config by type (admin only)
router.get("/:type", auth, async (req, res) => {
  try {
    const config = await Config.findOne({ type: req.params.type });
    if (!config) {
      return res.status(404).json({ message: "Config not found" });
    }
    res.json(config.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/config/:type
// @desc    Update config by type (admin only)
router.put(
  "/:type",
  [auth, body("data").isObject().withMessage("Data is required")],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { data } = req.body;

    try {
      let config = await Config.findOne({ type: req.params.type });

      if (config) {
        config.data = data;
        config.updatedAt = Date.now();
        await config.save();
      } else {
        config = new Config({
          type: req.params.type,
          data,
        });
        await config.save();
      }

      res.json({ message: "Config updated successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },
);

module.exports = router;
