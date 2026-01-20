const express = require("express");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");
const Admin = require("../models/Admin");

const router = express.Router();

// @route   POST /api/auth/login
// @desc    Authenticate admin and get token
router.post(
  "/login",
  [body("password").notEmpty().withMessage("Password is required")],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { password } = req.body;

    try {
      // For simplicity, use default admin
      // In production, create admin during setup
      let admin = await Admin.findOne({ username: "admin" });

      if (!admin) {
        admin = new Admin({
          username: "admin",
          password: process.env.ADMIN_PASSWORD,
        });
        await admin.save();
      }

      const isMatch = await admin.comparePassword(password);
      if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      const payload = {
        admin: {
          id: admin.id,
          username: admin.username,
        },
      };

      jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: "24h" },
        (err, token) => {
          if (err) throw err;
          res.json({ token });
        },
      );
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },
);

module.exports = router;
