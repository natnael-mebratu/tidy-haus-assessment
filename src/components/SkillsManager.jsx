import { useState, useEffect } from 'react';
import { SKILLS_CONFIG, SKILL_LEVELS } from '../config/skillsConfig';

function SkillsManager() {
  const [categories, setCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingSkill, setEditingSkill] = useState(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [isAddingSkill, setIsAddingSkill] = useState(null);

  // Load from localStorage or use default config
  useEffect(() => {
    const stored = localStorage.getItem('tidy-haus-skills-config');
    if (stored) {
      try {
        setCategories(JSON.parse(stored));
      } catch (e) {
        setCategories(SKILLS_CONFIG.categories);
      }
    } else {
      setCategories(SKILLS_CONFIG.categories);
    }
  }, []);

  const saveConfig = (newCategories) => {
    setCategories(newCategories);
    localStorage.setItem('tidy-haus-skills-config', JSON.stringify(newCategories));
  };

  // Category Management
  const handleAddCategory = () => {
    const newCategory = {
      id: `category-${Date.now()}`,
      name: 'New Category',
      description: 'Category description',
      skills: []
    };
    saveConfig([...categories, newCategory]);
    setIsAddingCategory(false);
  };

  const handleUpdateCategory = (categoryId, updates) => {
    const updated = categories.map(cat =>
      cat.id === categoryId ? { ...cat, ...updates } : cat
    );
    saveConfig(updated);
    setEditingCategory(null);
  };

  const handleDeleteCategory = (categoryId) => {
    if (confirm('Are you sure you want to delete this category and all its skills?')) {
      const updated = categories.filter(cat => cat.id !== categoryId);
      saveConfig(updated);
    }
  };

  // Skill Management
  const handleAddSkill = (categoryId) => {
    const newSkill = {
      id: `skill-${Date.now()}`,
      name: 'New Skill',
      requiredMinimum: 'Beginner',
      requiredForLevels: []
    };
    
    const updated = categories.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          skills: [...cat.skills, newSkill]
        };
      }
      return cat;
    });
    
    saveConfig(updated);
    setIsAddingSkill(null);
  };

  const handleUpdateSkill = (categoryId, skillId, updates) => {
    const updated = categories.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          skills: cat.skills.map(skill =>
            skill.id === skillId ? { ...skill, ...updates } : skill
          )
        };
      }
      return cat;
    });
    
    saveConfig(updated);
    setEditingSkill(null);
  };

  const handleDeleteSkill = (categoryId, skillId) => {
    if (confirm('Are you sure you want to delete this skill?')) {
      const updated = categories.map(cat => {
        if (cat.id === categoryId) {
          return {
            ...cat,
            skills: cat.skills.filter(skill => skill.id !== skillId)
          };
        }
        return cat;
      });
      
      saveConfig(updated);
    }
  };

  const handleReorderCategory = (categoryId, direction) => {
    const index = categories.findIndex(cat => cat.id === categoryId);
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === categories.length - 1)
    ) {
      return;
    }

    const newCategories = [...categories];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    [newCategories[index], newCategories[newIndex]] = [newCategories[newIndex], newCategories[index]];
    
    saveConfig(newCategories);
  };

  const handleResetToDefault = () => {
    if (confirm('Are you sure you want to reset all skills to default configuration? This cannot be undone!')) {
      localStorage.removeItem('tidy-haus-skills-config');
      setCategories(SKILLS_CONFIG.categories);
      alert('Skills configuration reset to default.');
    }
  };

  const totalSkills = categories.reduce((sum, cat) => sum + cat.skills.length, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Skills Management</h2>
          <p className="text-sm text-gray-600 mt-1">
            {totalSkills} skills across {categories.length} categories
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddingCategory(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Category
          </button>
          <button
            onClick={handleResetToDefault}
            className="px-4 py-2 border-2 border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
          >
            Reset to Default
          </button>
        </div>
      </div>

      {/* Warning */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div className="text-sm text-amber-900">
            <p className="font-medium mb-1">Important</p>
            <p>Changes to skills will affect new assessments. Existing submissions will not be recalculated automatically.</p>
          </div>
        </div>
      </div>

      {/* Categories List */}
      <div className="space-y-4">
        {categories.map((category, catIndex) => (
          <div key={category.id} className="bg-white rounded-lg shadow border border-gray-200">
            {/* Category Header */}
            <div className="p-4 bg-gray-50 border-b border-gray-200">
              {editingCategory === category.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={category.name}
                    onChange={(e) => {
                      const updated = categories.map(cat =>
                        cat.id === category.id ? { ...cat, name: e.target.value } : cat
                      );
                      setCategories(updated);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                  <input
                    type="text"
                    value={category.description}
                    onChange={(e) => {
                      const updated = categories.map(cat =>
                        cat.id === category.id ? { ...cat, description: e.target.value } : cat
                      );
                      setCategories(updated);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdateCategory(category.id, category)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingCategory(null)}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                    <p className="text-sm text-gray-600">{category.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{category.skills.length} skills</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleReorderCategory(category.id, 'up')}
                      disabled={catIndex === 0}
                      className="p-2 text-gray-600 hover:bg-gray-200 rounded disabled:opacity-30"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleReorderCategory(category.id, 'down')}
                      disabled={catIndex === categories.length - 1}
                      className="p-2 text-gray-600 hover:bg-gray-200 rounded disabled:opacity-30"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={() => setEditingCategory(category.id)}
                      className="px-3 py-1 text-sm border border-blue-600 text-blue-600 rounded hover:bg-blue-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setIsAddingSkill(category.id)}
                      className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      + Skill
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(category.id)}
                      className="px-3 py-1 text-sm border border-red-600 text-red-600 rounded hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Skills List */}
            <div className="p-4 space-y-2">
              {category.skills.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No skills yet. Click "+ Skill" to add one.</p>
              ) : (
                category.skills.map((skill) => (
                  <div key={skill.id} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50">
                    {editingSkill === skill.id ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={skill.name}
                          onChange={(e) => {
                            const updated = categories.map(cat => {
                              if (cat.id === category.id) {
                                return {
                                  ...cat,
                                  skills: cat.skills.map(s =>
                                    s.id === skill.id ? { ...s, name: e.target.value } : s
                                  )
                                };
                              }
                              return cat;
                            });
                            setCategories(updated);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          placeholder="Skill name"
                        />
                        
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Required Minimum</label>
                            <select
                              value={skill.requiredMinimum || 'Beginner'}
                              onChange={(e) => {
                                const updated = categories.map(cat => {
                                  if (cat.id === category.id) {
                                    return {
                                      ...cat,
                                      skills: cat.skills.map(s =>
                                        s.id === skill.id ? { ...s, requiredMinimum: e.target.value } : s
                                      )
                                    };
                                  }
                                  return cat;
                                });
                                setCategories(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                            >
                              {SKILL_LEVELS.filter(l => l !== 'None').map(level => (
                                <option key={level} value={level}>{level}</option>
                              ))}
                            </select>
                          </div>
                          
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Required for Levels</label>
                            <input
                              type="text"
                              value={(skill.requiredForLevels || []).join(', ')}
                              onChange={(e) => {
                                const levels = e.target.value.split(',').map(l => parseInt(l.trim())).filter(l => !isNaN(l) && l >= 1 && l <= 6);
                                const updated = categories.map(cat => {
                                  if (cat.id === category.id) {
                                    return {
                                      ...cat,
                                      skills: cat.skills.map(s =>
                                        s.id === skill.id ? { ...s, requiredForLevels: levels } : s
                                      )
                                    };
                                  }
                                  return cat;
                                });
                                setCategories(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                              placeholder="e.g. 1, 2, 3"
                            />
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleUpdateSkill(category.id, skill.id, skill)}
                            className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingSkill(null)}
                            className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 text-sm">{skill.name}</div>
                          <div className="text-xs text-gray-500 mt-1">
                            Min: {skill.requiredMinimum || 'None'} 
                            {skill.requiredForLevels && skill.requiredForLevels.length > 0 && (
                              <span className="ml-2">
                                • Required for: Level {skill.requiredForLevels.join(', ')}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingSkill(skill.id)}
                            className="px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteSkill(category.id, skill.id)}
                            className="px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
              
              {isAddingSkill === category.id && (
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => handleAddSkill(category.id)}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                  >
                    Add New Skill
                  </button>
                  <button
                    onClick={() => setIsAddingSkill(null)}
                    className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Category Form */}
      {isAddingCategory && (
        <div className="bg-white rounded-lg shadow border-2 border-blue-500 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Category</h3>
          <div className="flex gap-3">
            <button
              onClick={handleAddCategory}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Create Category
            </button>
            <button
              onClick={() => setIsAddingCategory(false)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SkillsManager;
