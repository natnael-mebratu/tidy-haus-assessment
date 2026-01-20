const express = require("express");
const { body, validationResult } = require("express-validator");
const Submission = require("../models/Submission");
const auth = require("../middleware/auth");

const router = express.Router();

// @route   GET /api/submissions
// @desc    Get all submissions (admin only)
router.get("/", auth, async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ timestamp: -1 });
    res.json(submissions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/submissions/:id
// @desc    Get submission by id (admin only)
router.get("/:id", auth, async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }
    res.json(submission);
  } catch (err) {
    console.error(err);
    if (err.kind === "ObjectId") {
      return res.status(404).json({ message: "Submission not found" });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/submissions
// @desc    Create new submission (public)
router.post(
  "/",
  [
    body("workerName").notEmpty().withMessage("Worker name is required"),
    body("assessmentData")
      .isObject()
      .withMessage("Assessment data is required"),
    body("results").isObject().withMessage("Results are required"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { workerName, assessmentData, results } = req.body;

    try {
      const newSubmission = new Submission({
        workerName,
        assessmentData,
        results,
      });

      const submission = await newSubmission.save();
      res.json(submission);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },
);

module.exports = router;
