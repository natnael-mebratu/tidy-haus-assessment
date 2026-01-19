import { SKILL_LEVELS } from '../config/skillsConfig';

function SkillRating({ skill, value, onChange }) {
  const handleChange = (e) => {
    onChange(skill.id, e.target.value);
  };

  return (
    <div className="py-3 border-b border-gray-200 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="text-sm font-medium text-gray-900">
            {skill.name}
          </div>
        </div>

        {/* Dropdown select for skill level */}
        <select
          value={value || 'None'}
          onChange={handleChange}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm min-w-[140px]"
        >
          {SKILL_LEVELS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default SkillRating;
