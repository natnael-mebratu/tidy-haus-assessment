import { useState, useEffect } from 'react';
import CategorySection from './CategorySection';
import { SKILLS_CONFIG, REGIONS } from '../config/skillsConfig';
import { calculateScore, getAllSkills } from '../utils/scoringEngine';

function AssessmentForm({ onSubmit }) {
  const [workerName, setWorkerName] = useState('');
  const [region, setRegion] = useState('');
  const [assessmentData, setAssessmentData] = useState({});
  const [liveResults, setLiveResults] = useState(null);
  const [showLiveResults, setShowLiveResults] = useState(false);

  // Auto-save to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tidy-haus-assessment-draft');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setWorkerName(data.workerName || '');
        setRegion(data.region || '');
        setAssessmentData(data.assessmentData || {});
      } catch (e) {
        console.error('Failed to load saved draft:', e);
      }
    }
  }, []);

  useEffect(() => {
    const draft = {
      workerName,
      region,
      assessmentData
    };
    localStorage.setItem('tidy-haus-assessment-draft', JSON.stringify(draft));
  }, [workerName, region, assessmentData]);

  // Calculate live results when data changes
  useEffect(() => {
    if (region && workerName) {
      try {
        const results = calculateScore({
          workerName,
          region,
          ...assessmentData
        });
        setLiveResults(results);
      } catch (e) {
        setLiveResults(null);
      }
    }
  }, [workerName, region, assessmentData]);

  const handleSkillChange = (skillId, level) => {
    // Prevent any form submission
    setAssessmentData(prev => ({
      ...prev,
      [skillId]: level
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!workerName.trim()) {
      alert('Please enter worker name');
      return;
    }
    
    if (!region) {
      alert('Please select a region');
      return;
    }

    const finalData = {
      workerName,
      region,
      ...assessmentData
    };

    onSubmit(finalData);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to clear all data?')) {
      setWorkerName('');
      setRegion('');
      setAssessmentData({});
      localStorage.removeItem('tidy-haus-assessment-draft');
    }
  };

  // Calculate overall completion
  const allSkills = getAllSkills();
  const completedSkills = allSkills.filter(
    skill => assessmentData[skill.id] && assessmentData[skill.id] !== 'None'
  ).length;
  const overallCompletion = Math.round((completedSkills / allSkills.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Skills Assessment Form</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Worker Name */}
          <div>
            <label htmlFor="workerName" className="block text-sm font-medium text-gray-700 mb-2">
              Worker Name *
            </label>
            <input
              id="workerName"
              type="text"
              value={workerName}
              onChange={(e) => setWorkerName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter full name"
              required
            />
          </div>

          {/* Region */}
          <div>
            <label htmlFor="region" className="block text-sm font-medium text-gray-700 mb-2">
              Region *
            </label>
            <select
              id="region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Select region...</option>
              {REGIONS.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Options */}
        <div className="mt-6 flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showLiveResults}
              onChange={(e) => setShowLiveResults(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Show live results</span>
          </label>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Overall Progress</span>
          <span className="text-sm font-medium text-gray-900">
            {completedSkills} / {allSkills.length} skills ({overallCompletion}%)
          </span>
        </div>
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300"
            style={{ width: `${overallCompletion}%` }}
          />
        </div>
      </div>

      {/* Live Results */}
      {showLiveResults && liveResults && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow-lg p-6 border-2 border-blue-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Results Preview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 shadow">
              <div className="text-sm text-gray-600 mb-1">Total Points</div>
              <div className="text-3xl font-bold text-blue-600">{liveResults.totalPoints}</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <div className="text-sm text-gray-600 mb-1">Qualified Level</div>
              <div className="text-3xl font-bold text-green-600">
                {liveResults.qualifiedLevel > 0 ? `Level ${liveResults.qualifiedLevel}` : 'Not Qualified'}
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <div className="text-sm text-gray-600 mb-1">Hourly Rate</div>
              <div className="text-3xl font-bold text-purple-600">${liveResults.payRate}</div>
            </div>
          </div>
          {liveResults.nextLevel && liveResults.missingSkills.length > 0 && (
            <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <div className="text-sm font-medium text-amber-900 mb-2">
                For Level {liveResults.nextLevel}, you need {liveResults.missingSkills.length} more skills:
              </div>
              <div className="text-xs text-amber-800">
                {liveResults.missingSkills.slice(0, 5).map(s => s.name).join(', ')}
                {liveResults.missingSkills.length > 5 && ` and ${liveResults.missingSkills.length - 5} more...`}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Category Sections */}
      <div className="space-y-4">
        {SKILLS_CONFIG.categories.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            assessmentData={assessmentData}
            onChange={handleSkillChange}
          />
        ))}
      </div>

      {/* Action Buttons */}
      <div className="bg-white rounded-lg shadow p-6 sticky bottom-0 border-t-4 border-blue-500">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Reset Form
          </button>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm text-gray-600">Ready to submit?</div>
              <div className="text-xs text-gray-500">{completedSkills} skills assessed</div>
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              Calculate Results
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssessmentForm;
