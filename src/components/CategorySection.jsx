import { useState } from 'react';
import SkillRating from './SkillRating';

function CategorySection({ category, assessmentData, onChange }) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Calculate completion percentage for this category
  const completedSkills = category.skills.filter(
    skill => assessmentData[skill.id] && assessmentData[skill.id] !== 'None'
  ).length;
  const completionPercent = Math.round((completedSkills / category.skills.length) * 100);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      {/* Header - Clickable to expand/collapse */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <svg
              className={`w-5 h-5 text-gray-500 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <div className="text-left">
            <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
            <p className="text-sm text-gray-600">{category.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Progress indicator */}
          <div className="text-right">
            <div className="text-sm font-medium text-gray-900">
              {completedSkills} / {category.skills.length}
            </div>
            <div className="text-xs text-gray-500">
              {completionPercent}% complete
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>
      </button>

      {/* Skills list - Shown when expanded */}
      {isExpanded && (
        <div className="px-6 py-4 divide-y divide-gray-200">
          {category.skills.map((skill) => (
            <SkillRating
              key={skill.id}
              skill={skill}
              value={assessmentData[skill.id] || 'None'}
              onChange={onChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CategorySection;
