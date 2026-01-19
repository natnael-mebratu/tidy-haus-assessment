import { useState } from 'react';
import { SKILLS_CONFIG, PAY_RATES, REGIONS } from '../config/skillsConfig';
import SkillsManager from './SkillsManager';

function ConfigurationManager() {
  const [activeTab, setActiveTab] = useState('pay-rates');
  const [payRates, setPayRates] = useState(PAY_RATES);
  const [editingRegion, setEditingRegion] = useState(null);
  const [tempRates, setTempRates] = useState({});
  const [levelRequirements, setLevelRequirements] = useState(() => {
    const stored = localStorage.getItem('tidy-haus-level-requirements');
    return stored ? JSON.parse(stored) : {
      1: { requiredSkills: 14, description: 'Entry level' },
      2: { requiredSkills: 19, description: 'Basic proficiency' },
      3: { requiredSkills: 41, description: 'Intermediate' },
      4: { requiredSkills: 62, description: 'Advanced' },
      5: { requiredSkills: 70, description: 'Expert' },
      6: { requiredSkills: 78, description: 'Master' }
    };
  });
  const [editingLevel, setEditingLevel] = useState(null);

  const handleEditRegion = (region) => {
    setEditingRegion(region);
    setTempRates(payRates[region]);
  };

  const handleSaveRegion = () => {
    if (editingRegion) {
      const updated = {
        ...payRates,
        [editingRegion]: tempRates
      };
      setPayRates(updated);
      // In a real app, you'd save this to backend or localStorage
      localStorage.setItem('tidy-haus-pay-rates', JSON.stringify(updated));
      setEditingRegion(null);
      alert('Pay rates updated successfully!');
    }
  };

  const handleCancelEdit = () => {
    setEditingRegion(null);
    setTempRates({});
  };

  const calculateIntermediateLevels = (level1, level6) => {
    const levels = { 1: level1, 6: level6 };
    for (let i = 2; i <= 5; i++) {
      levels[i] = Math.round((level1 + ((level6 - level1) * (i - 1) / 5)) * 100) / 100;
    }
    return levels;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Configuration Management</h2>
        <p className="text-sm text-gray-600 mt-1">
          Manage pay rates and system settings
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('pay-rates')}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-colors
              ${activeTab === 'pay-rates'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            Pay Rates
          </button>
          <button
            onClick={() => setActiveTab('level-requirements')}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-colors
              ${activeTab === 'level-requirements'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            Level Requirements
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-colors
              ${activeTab === 'skills'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            Skills Management
          </button>
        </nav>
      </div>

      {/* Pay Rates Tab */}
      {activeTab === 'pay-rates' && (
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm text-blue-900">
                <p className="font-medium mb-1">Pay Rate Formula</p>
                <p>Levels 2-5 are automatically calculated using linear interpolation between Level 1 and Level 6:</p>
                <code className="block mt-2 bg-white px-2 py-1 rounded">
                  Level X = Level 1 + (Level 6 - Level 1) × (X-1) / 5
                </code>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {REGIONS.map((region) => {
              const rates = payRates[region];
              const allLevels = calculateIntermediateLevels(rates.level1, rates.level6);
              const isEditing = editingRegion === region;

              return (
                <div key={region} className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{region}</h3>
                    {!isEditing && (
                      <button
                        onClick={() => handleEditRegion(region)}
                        className="px-3 py-1 text-sm border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors"
                      >
                        Edit
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Level 1 Rate
                        </label>
                        <div className="flex items-center">
                          <span className="text-gray-500 mr-2">$</span>
                          <input
                            type="number"
                            step="0.01"
                            value={tempRates.level1}
                            onChange={(e) => setTempRates({ ...tempRates, level1: parseFloat(e.target.value) })}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Level 6 Rate
                        </label>
                        <div className="flex items-center">
                          <span className="text-gray-500 mr-2">$</span>
                          <input
                            type="number"
                            step="0.01"
                            value={tempRates.level6}
                            onChange={(e) => setTempRates({ ...tempRates, level6: parseFloat(e.target.value) })}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded p-3">
                        <p className="text-xs text-gray-600 mb-2">Calculated Rates:</p>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          {Object.entries(calculateIntermediateLevels(tempRates.level1, tempRates.level6)).map(([level, rate]) => (
                            <div key={level}>
                              <span className="text-gray-600">L{level}:</span>{' '}
                              <span className="font-medium">${rate}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={handleSaveRegion}
                          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {Object.entries(allLevels).map(([level, rate]) => (
                        <div key={level} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                          <span className="text-sm text-gray-600">Level {level}</span>
                          <span className="text-sm font-medium text-gray-900">${rate}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Level Requirements Tab */}
      {activeTab === 'level-requirements' && (
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm text-blue-900">
                <p className="font-medium mb-1">Level Requirements</p>
                <p>Define how many skills and which minimum proficiencies are required for each level.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(levelRequirements).map(([level, req]) => {
              const isEditing = editingLevel === level;

              return (
                <div key={level} className="bg-white rounded-lg shadow p-6 border-2 border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Level {level}</h3>
                    {!isEditing && (
                      <button
                        onClick={() => setEditingLevel(level)}
                        className="px-3 py-1 text-sm border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors"
                      >
                        Edit
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Required Skills Count
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={req.requiredSkills}
                          onChange={(e) => {
                            const updated = {
                              ...levelRequirements,
                              [level]: { ...req, requiredSkills: parseInt(e.target.value) || 0 }
                            };
                            setLevelRequirements(updated);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <input
                          type="text"
                          value={req.description}
                          onChange={(e) => {
                            const updated = {
                              ...levelRequirements,
                              [level]: { ...req, description: e.target.value }
                            };
                            setLevelRequirements(updated);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            localStorage.setItem('tidy-haus-level-requirements', JSON.stringify(levelRequirements));
                            setEditingLevel(null);
                            alert('Level requirements saved!');
                          }}
                          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingLevel(null)}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="text-center py-4">
                        <div className="text-4xl font-bold text-blue-600 mb-2">
                          {req.requiredSkills}
                        </div>
                        <div className="text-sm text-gray-600">skills required</div>
                      </div>
                      <div className="pt-3 border-t border-gray-200">
                        <p className="text-sm text-gray-700 text-center">{req.description}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div className="text-sm text-amber-900">
                <p className="font-medium mb-1">Note</p>
                <p>
                  These are general requirements. Specific skill minimums are configured in the Skills Management tab.
                  A worker must meet the minimum proficiency for ALL required skills at their target level.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Management Tab */}
      {activeTab === 'skills' && (
        <SkillsManager />
      )}
    </div>
  );
}

export default ConfigurationManager;
