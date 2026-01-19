import { POINT_MAP, SKILLS_CONFIG, PAY_RATES, ONE_BUT_NOT_BOTH_GROUPS } from '../config/skillsConfig';

/**
 * Calculate pay rate for a given region and level
 * Uses linear interpolation between level 1 and level 6
 */
export function calculatePayRate(region, level) {
  if (level === 0) return 0;
  
  const rates = PAY_RATES[region];
  if (!rates) return 0;
  
  const { level1, level6 } = rates;
  
  // Linear interpolation formula: level_X = level_1 + (level_6 - level_1) * (X-1) / 5
  const payRate = level1 + ((level6 - level1) * (level - 1)) / 5;
  
  return Math.round(payRate * 100) / 100; // Round to 2 decimal places
}

/**
 * Get all skills required for a specific level
 */
export function getRequiredSkillsForLevel(level) {
  const requiredSkills = [];
  
  SKILLS_CONFIG.categories.forEach(category => {
    category.skills.forEach(skill => {
      if (skill.requiredForLevels && skill.requiredForLevels.includes(level)) {
        requiredSkills.push({
          ...skill,
          categoryId: category.id,
          categoryName: category.name
        });
      }
    });
  });
  
  return requiredSkills;
}

/**
 * Get all skills flattened into a single array
 */
export function getAllSkills() {
  const allSkills = [];
  
  SKILLS_CONFIG.categories.forEach(category => {
    category.skills.forEach(skill => {
      allSkills.push({
        ...skill,
        categoryId: category.id,
        categoryName: category.name
      });
    });
  });
  
  return allSkills;
}

/**
 * Main scoring function
 * Takes assessment data and calculates total score, level, and pay rate
 */
export function calculateScore(assessmentData) {
  if (!assessmentData.region) {
    throw new Error('Region is required for assessment');
  }
  
  let totalPoints = 0;
  const skillsScored = {};
  const oneButNotBothScores = {};
  
  // Initialize one-but-not-both group tracking
  ONE_BUT_NOT_BOTH_GROUPS.forEach(group => {
    oneButNotBothScores[group.id] = {
      maxPoints: 0,
      maxSkill: null,
      skills: []
    };
  });
  
  // Step 1: Calculate points for each skill
  getAllSkills().forEach(skill => {
    const userLevel = assessmentData[skill.id] || 'None';
    const points = POINT_MAP[userLevel] || 0;
    
    skillsScored[skill.id] = {
      level: userLevel,
      points: points,
      requiredMinimum: skill.requiredMinimum,
      requiredMinimumPoints: POINT_MAP[skill.requiredMinimum] || 0,
      meetsMinimum: points >= (POINT_MAP[skill.requiredMinimum] || 0)
    };
    
    // Handle one-but-not-both groups
    if (skill.groupId) {
      oneButNotBothScores[skill.groupId].skills.push({
        skillId: skill.id,
        skillName: skill.name,
        points: points
      });
      
      if (points > oneButNotBothScores[skill.groupId].maxPoints) {
        oneButNotBothScores[skill.groupId].maxPoints = points;
        oneButNotBothScores[skill.groupId].maxSkill = skill.id;
      }
    } else {
      // Regular skill - add points directly
      totalPoints += points;
    }
  });
  
  // Step 2: Add max points from one-but-not-both groups
  Object.values(oneButNotBothScores).forEach(group => {
    totalPoints += group.maxPoints;
  });
  
  // Step 3: Determine qualified level
  let qualifiedLevel = 0;
  
  for (let level = 1; level <= 6; level++) {
    const requiredSkills = getRequiredSkillsForLevel(level);
    
    // Check if all required skills meet their minimum
    const allMet = requiredSkills.every(skill => {
      const scored = skillsScored[skill.id];
      if (!scored) return false;
      return scored.meetsMinimum;
    });
    
    if (allMet) {
      qualifiedLevel = level;
    } else {
      // Stop at first level where requirements aren't met
      break;
    }
  }
  
  // Step 4: Calculate pay rate
  const payRate = calculatePayRate(assessmentData.region, qualifiedLevel);
  
  // Step 5: Calculate category breakdown
  const categoryBreakdown = {};
  
  SKILLS_CONFIG.categories.forEach(category => {
    let categoryPoints = 0;
    let skillsInCategory = 0;
    const categorySkills = [];
    
    category.skills.forEach(skill => {
      const scored = skillsScored[skill.id];
      if (scored) {
        skillsInCategory++;
        
        // For one-but-not-both skills, only count if it's the max in its group
        if (skill.groupId) {
          const group = oneButNotBothScores[skill.groupId];
          if (group.maxSkill === skill.id) {
            categoryPoints += scored.points;
          }
        } else {
          categoryPoints += scored.points;
        }
        
        categorySkills.push({
          ...skill,
          ...scored
        });
      }
    });
    
    categoryBreakdown[category.id] = {
      name: category.name,
      points: categoryPoints,
      skillCount: skillsInCategory,
      skills: categorySkills
    };
  });
  
  // Step 6: Identify what's needed for next level
  const nextLevel = qualifiedLevel + 1;
  let missingSkills = [];
  
  if (nextLevel <= 6) {
    const requiredForNext = getRequiredSkillsForLevel(nextLevel);
    missingSkills = requiredForNext.filter(skill => {
      const scored = skillsScored[skill.id];
      return !scored || !scored.meetsMinimum;
    }).map(skill => ({
      id: skill.id,
      name: skill.name,
      categoryName: skill.categoryName,
      requiredMinimum: skill.requiredMinimum,
      currentLevel: skillsScored[skill.id]?.level || 'None'
    }));
  }
  
  return {
    totalPoints,
    qualifiedLevel,
    payRate,
    region: assessmentData.region,
    skillsScored,
    categoryBreakdown,
    oneButNotBothScores,
    missingSkills,
    nextLevel: nextLevel <= 6 ? nextLevel : null
  };
}

/**
 * Validate assessment data
 */
export function validateAssessment(assessmentData) {
  const errors = [];
  
  if (!assessmentData.region) {
    errors.push('Region is required');
  }
  
  if (!assessmentData.workerName || assessmentData.workerName.trim() === '') {
    errors.push('Worker name is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}
