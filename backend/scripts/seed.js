const mongoose = require("mongoose");
const Config = require("../models/Config");
require("dotenv").config();

const SKILLS_CONFIG = {
  categories: [
    // Copy the entire SKILLS_CONFIG from src/config/skillsConfig.js
    // For brevity, I'll summarize but in practice copy all
    {
      id: "organizing-services",
      name: "Organizing Services",
      description: "Core organizing and system setup skills",
      skills: [
        {
          id: "mac",
          name: "Mac",
          requiredMinimum: "Advanced",
          requiredForLevels: [3, 4, 5, 6],
          groupId: "operating-system",
        },
        // ... include all skills
      ],
    },
    // ... include all categories
  ],
};

const PAY_RATES = {
  "US Northeast": { level1: 25, level6: 55 },
  "US Southeast": { level1: 23, level6: 45 },
  "US South": { level1: 20, level6: 40 },
  "US Midwest": { level1: 20, level6: 40 },
  "US North": { level1: 20, level6: 40 },
  "US Northwest": { level1: 22, level6: 50 },
  "US Southwest": { level1: 22, level6: 50 },
  Canada: { level1: 25, level6: 55 },
  Europe: { level1: 27, level6: 55 },
};

const LEVEL_REQUIREMENTS = {
  1: { requiredSkills: 14, description: "Entry level" },
  2: { requiredSkills: 19, description: "Basic proficiency" },
  3: { requiredSkills: 41, description: "Intermediate" },
  4: { requiredSkills: 62, description: "Advanced" },
  5: { requiredSkills: 70, description: "Expert" },
  6: { requiredSkills: 78, description: "Master" },
};

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    // Seed skills config
    await Config.findOneAndUpdate(
      { type: "skills-config" },
      { data: SKILLS_CONFIG, updatedAt: new Date() },
      { upsert: true },
    );

    // Seed pay rates
    await Config.findOneAndUpdate(
      { type: "pay-rates" },
      { data: PAY_RATES, updatedAt: new Date() },
      { upsert: true },
    );

    // Seed level requirements
    await Config.findOneAndUpdate(
      { type: "level-requirements" },
      { data: LEVEL_REQUIREMENTS, updatedAt: new Date() },
      { upsert: true },
    );

    console.log("Database seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
