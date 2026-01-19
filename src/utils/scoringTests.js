import { calculateScore, calculatePayRate } from './scoringEngine';
import { POINT_MAP } from '../config/skillsConfig';

/**
 * Test cases to verify scoring engine matches Excel logic
 */

// Test 1: Pay rate calculation
export function testPayRates() {
  console.log('Testing Pay Rate Calculations:');
  console.log('================================');
  
  const testCases = [
    { region: 'US Northeast', level: 1, expected: 25 },
    { region: 'US Northeast', level: 2, expected: 31 },
    { region: 'US Northeast', level: 3, expected: 37 },
    { region: 'US Northeast', level: 4, expected: 43 },
    { region: 'US Northeast', level: 5, expected: 49 },
    { region: 'US Northeast', level: 6, expected: 55 },
    { region: 'US South', level: 1, expected: 20 },
    { region: 'US South', level: 6, expected: 40 },
  ];
  
  let passed = 0;
  let failed = 0;
  
  testCases.forEach(({ region, level, expected }) => {
    const result = calculatePayRate(region, level);
    const match = Math.abs(result - expected) < 0.01;
    
    if (match) {
      passed++;
      console.log(`✓ ${region} Level ${level}: $${result} (expected $${expected})`);
    } else {
      failed++;
      console.log(`✗ ${region} Level ${level}: $${result} (expected $${expected})`);
    }
  });
  
  console.log(`\nPassed: ${passed}/${testCases.length}`);
  console.log(`Failed: ${failed}/${testCases.length}\n`);
}

// Test 2: Level 1 qualification
export function testLevel1Qualification() {
  console.log('Testing Level 1 Qualification:');
  console.log('================================');
  
  // Level 1 requires:
  // - Taxonomy Creation (Intermediate)
  // - Deduplication Software (Beginner)
  // - Basic System Setup (Intermediate)
  // - Internet Accounts (Intermediate)
  // And 10 more skills...
  
  const assessmentData = {
    workerName: 'Test Worker',
    region: 'US Northeast',
    // All Level 1 required skills at minimum level
    'taxonomy-creation': 'Intermediate',
    'deduplication-software': 'Beginner',
    'basic-system-setup': 'Intermediate',
    'internet-accounts': 'Intermediate',
    // Add remaining Level 1 skills...
  };
  
  const result = calculateScore(assessmentData);
  console.log(`Total Points: ${result.totalPoints}`);
  console.log(`Qualified Level: ${result.qualifiedLevel}`);
  console.log(`Pay Rate: $${result.payRate}`);
  console.log(`Missing Skills for Next Level: ${result.missingSkills.length}`);
  console.log('');
}

// Test 3: One-but-not-both logic
export function testOneButNotBoth() {
  console.log('Testing One-But-Not-Both Logic:');
  console.log('================================');
  
  // Test Mac vs PC
  const testBothSelected = {
    workerName: 'Test Worker',
    region: 'US Northeast',
    'mac': 'Advanced',      // 3 points
    'pc': 'Intermediate',   // 2 points
  };
  
  const result = calculateScore(testBothSelected);
  const osGroup = result.oneButNotBothScores['operating-system'];
  
  console.log('When both Mac (Advanced) and PC (Intermediate) are selected:');
  console.log(`  Max points used: ${osGroup.maxPoints} (should be 3)`);
  console.log(`  Max skill: ${osGroup.maxSkill} (should be 'mac')`);
  
  if (osGroup.maxPoints === 3 && osGroup.maxSkill === 'mac') {
    console.log('✓ One-but-not-both logic working correctly');
  } else {
    console.log('✗ One-but-not-both logic failed');
  }
  console.log('');
}

// Test 4: Point mapping
export function testPointMapping() {
  console.log('Testing Point Mapping:');
  console.log('================================');
  
  const expected = {
    'None': 0,
    'Beginner': 1,
    'Intermediate': 2,
    'Advanced': 3,
    'Expert': 4
  };
  
  let allMatch = true;
  
  Object.keys(expected).forEach(level => {
    const actual = POINT_MAP[level];
    const match = actual === expected[level];
    
    if (match) {
      console.log(`✓ ${level}: ${actual} points`);
    } else {
      console.log(`✗ ${level}: ${actual} points (expected ${expected[level]})`);
      allMatch = false;
    }
  });
  
  if (allMatch) {
    console.log('\n✓ All point mappings correct');
  } else {
    console.log('\n✗ Some point mappings incorrect');
  }
  console.log('');
}

// Run all tests
export function runAllTests() {
  console.clear();
  console.log('TIDY HAUS SCORING ENGINE TESTS');
  console.log('================================\n');
  
  testPointMapping();
  testPayRates();
  testOneButNotBoth();
  testLevel1Qualification();
  
  console.log('Tests complete!');
}
