import React from 'react';

const CharacterProficiencies = ({ proficiencies = [], stats, proficiencyBonus }) => {
    const calculateSkillModifier = (skill) => {
        const baseStat = stats[skill.ability];
        const baseModifier = Math.floor((baseStat - 10) / 2);
        return baseModifier + (proficiencies.includes(skill.name) ? proficiencyBonus : 0);
    };

    const skills = [
        { name: 'Acrobatics', ability: 'dexterity' },
        { name: 'Animal Handling', ability: 'wisdom' },
        { name: 'Arcana', ability: 'intelligence' },
        { name: 'Athletics', ability: 'strength' },
        { name: 'Deception', ability: 'charisma' },
        { name: 'History', ability: 'intelligence' },
        { name: 'Insight', ability: 'wisdom' },
        { name: 'Intimidation', ability: 'charisma' },
        { name: 'Investigation', ability: 'intelligence' },
        { name: 'Medicine', ability: 'wisdom' },
        { name: 'Nature', ability: 'intelligence' },
        { name: 'Perception', ability: 'wisdom' },
        { name: 'Performance', ability: 'charisma' },
        { name: 'Persuasion', ability: 'charisma' },
        { name: 'Religion', ability: 'intelligence' },
        { name: 'Sleight of Hand', ability: 'dexterity' },
        { name: 'Stealth', ability: 'dexterity' },
        { name: 'Survival', ability: 'wisdom' }
    ];

    return (
        <div className="character-proficiencies">
            <h3>Skills</h3>
            <div className="skills-list">
                {skills.map(skill => (
                    <div
                        key={skill.name}
                        className={`skill ${Array.isArray(proficiencies) && proficiencies.includes(skill.name) ? 'proficient' : ''}`}
                    >
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-modifier">
                            {calculateSkillModifier(skill) >= 0 ? '+' : ''}
                            {calculateSkillModifier(skill)}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CharacterProficiencies;