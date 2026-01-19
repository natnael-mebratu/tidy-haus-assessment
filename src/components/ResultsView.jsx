import { useState } from 'react';

function ResultsView({ results, onNewAssessment }) {
  const [expandedCategories, setExpandedCategories] = useState({});

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const handleExport = () => {
    // Prepare CSV data
    const csvData = [
      ['Tidy Haus Skills Assessment Results'],
      [''],
      ['Worker Name', results.workerName || 'N/A'],
      ['Region', results.region],
      ['Assessment Date', new Date().toLocaleDateString()],
      [''],
      ['RESULTS'],
      ['Total Points', results.totalPoints],
      ['Qualified Level', results.qualifiedLevel > 0 ? `Level ${results.qualifiedLevel}` : 'Not Qualified'],
      ['Hourly Rate', `$${results.payRate}`],
      [''],
      ['CATEGORY BREAKDOWN'],
      ['Category', 'Points', 'Skills Assessed'],
    ];

    Object.entries(results.categoryBreakdown).forEach(([id, category]) => {
      csvData.push([category.name, category.points, category.skillCount]);
    });

    if (results.missingSkills && results.missingSkills.length > 0) {
      csvData.push(['']);
      csvData.push([`SKILLS NEEDED FOR LEVEL ${results.nextLevel}`]);
      csvData.push(['Skill Name', 'Category', 'Required Level', 'Current Level']);
      
      results.missingSkills.forEach(skill => {
        csvData.push([
          skill.name,
          skill.categoryName,
          skill.requiredMinimum,
          skill.currentLevel
        ]);
      });
    }

    // Convert to CSV string
    const csvString = csvData.map(row => row.join(',')).join('\n');
    
    // Download
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `assessment-${results.workerName?.replace(/\s+/g, '_')}-${Date.now()}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Assessment Complete!</h2>
            <p className="text-blue-100">Results for {results.workerName || 'Worker'}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-blue-100">Region</div>
            <div className="text-xl font-semibold">{results.region}</div>
          </div>
        </div>
      </div>

      {/* Main Results */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-blue-500">
          <div className="text-sm font-medium text-gray-600 mb-2">Total Points</div>
          <div className="text-4xl font-bold text-blue-600 mb-2">{results.totalPoints}</div>
          <div className="text-xs text-gray-500">
            From {Object.keys(results.skillsScored).length} skills assessed
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-green-500">
          <div className="text-sm font-medium text-gray-600 mb-2">Qualified Level</div>
          <div className="text-4xl font-bold text-green-600 mb-2">
            {results.qualifiedLevel > 0 ? `Level ${results.qualifiedLevel}` : 'Not Qualified'}
          </div>
          <div className="text-xs text-gray-500">
            {results.qualifiedLevel === 6 ? 'Maximum level achieved!' : 
             results.nextLevel ? `Next: Level ${results.nextLevel}` : 'Start building skills'}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-purple-500">
          <div className="text-sm font-medium text-gray-600 mb-2">Hourly Rate</div>
          <div className="text-4xl font-bold text-purple-600 mb-2">${results.payRate}</div>
          <div className="text-xs text-gray-500">
            Based on {results.region}
          </div>
        </div>
      </div>

      {/* Missing Skills for Next Level */}
      {results.nextLevel && results.missingSkills && results.missingSkills.length > 0 && (
        <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-amber-900 mb-2">
                Path to Level {results.nextLevel}
              </h3>
              <p className="text-sm text-amber-800 mb-4">
                You need to improve {results.missingSkills.length} skills to reach the next level:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {results.missingSkills.slice(0, 10).map((skill, idx) => (
                  <div key={idx} className="bg-white rounded p-3 border border-amber-200">
                    <div className="font-medium text-gray-900 text-sm">{skill.name}</div>
                    <div className="text-xs text-gray-600 mt-1">
                      Current: <span className="font-medium">{skill.currentLevel}</span> → 
                      Need: <span className="font-medium text-amber-700">{skill.requiredMinimum}</span>
                    </div>
                  </div>
                ))}
              </div>
              {results.missingSkills.length > 10 && (
                <div className="mt-3 text-sm text-amber-700">
                  ...and {results.missingSkills.length - 10} more skills
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Category Breakdown */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Category Breakdown</h3>
        <div className="space-y-3">
          {Object.entries(results.categoryBreakdown).map(([categoryId, category]) => (
            <div key={categoryId} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleCategory(categoryId)}
                className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-3">
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedCategories[categoryId] ? 'rotate-90' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="font-medium text-gray-900">{category.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">{category.skillCount} skills</span>
                  <span className="text-lg font-bold text-blue-600">{category.points} pts</span>
                </div>
              </button>

              {expandedCategories[categoryId] && (
                <div className="px-4 py-3 bg-white border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {category.skills.map((skill, idx) => (
                      <div key={idx} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded text-sm">
                        <span className="text-gray-700">{skill.name}</span>
                        <span className={`font-medium ${skill.points > 0 ? 'text-blue-600' : 'text-gray-400'}`}>
                          {skill.level} ({skill.points} pts)
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handleExport}
          className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export Results (CSV)
        </button>

        <button
          onClick={onNewAssessment}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
        >
          Start New Assessment
        </button>
      </div>
    </div>
  );
}

export default ResultsView;
