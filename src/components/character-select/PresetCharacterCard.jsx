import React from 'react';

const PresetCharacterCard = ({ character, onSelect }) => {
    const calculateModifier = (stat) => {
        return Math.floor((stat - 10) / 2);
    };

    return (
        <div className="preset-character-card" onClick={onSelect}>
            <header className="character-header">
                <h3>{character.name}</h3>
                <div className="character-meta">
                    Level {character.level} {character.race} {character.class}
                </div>
            </header>

            <div className="character-stats">
                {Object.entries(character.stats).map(([stat, value]) => (
                    <div key={stat} className="stat-item">
                        <span className="stat-name">{stat.charAt(0).toUpperCase()}</span>
                        <span className="stat-value">{value}</span>
                        <span className="stat-modifier">
                            {calculateModifier(value) >= 0 ? '+' : ''}
                            {calculateModifier(value)}
                        </span>
                    </div>
                ))}
            </div>

            <div className="character-proficiencies">
                <h4>Proficiencies</h4>
                <div className="proficiency-list">
                    {character.proficiencies.map(prof => (
                        <span key={prof} className="proficiency-tag">
                            {prof}
                        </span>
                    ))}
                </div>
            </div>

            <button className="select-button">
                Choose {character.name}
            </button>
        </div>
    );
};

export default PresetCharacterCard;