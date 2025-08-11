import React from 'react';

const CharacterStats = ({ stats, onStatsChange }) => {
  const modifierFromStat = (value) => {
    return Math.floor((value - 10) / 2);
  };

  const handleStatChange = (stat, value) => {
    onStatsChange({
      ...stats,
      [stat]: Math.max(3, Math.min(18, parseInt(value) || 0))
    });
  };

  return (
    <div className="character-stats">
      {Object.entries(stats).map(([stat, value]) => (
        <div key={stat} className="stat-container">
          <label htmlFor={stat}>{stat.charAt(0).toUpperCase() + stat.slice(1)}</label>
          <input
            type="number"
            id={stat}
            value={value}
            onChange={(e) => handleStatChange(stat, e.target.value)}
            min="3"
            max="18"
          />
          <span className="modifier">
            {modifierFromStat(value) >= 0 ? '+' : ''}
            {modifierFromStat(value)}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CharacterStats;