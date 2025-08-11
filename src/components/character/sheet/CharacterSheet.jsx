import React from 'react';
import { useGameContext } from '../../../contexts/GameContext';
import CharacterStats from '../CharacterStats';
import CharacterProficiencies from './CharacterProficiencies';

const CharacterSheet = () => {
    const { state } = useGameContext();
    const { player } = state;

    if (!player) return null;

    const calculateModifier = (stat) => {
        return Math.floor((stat - 10) / 2);
    };

    const proficiencyBonus = Math.floor((player.level - 1) / 4) + 2;

    return (
        <div className="character-sheet">
            <header className="sheet-header">
                <h2>{player.name}</h2>
                <div className="character-meta">
                    <span>Level {player.level} {player.race} {player.class}</span>
                </div>
            </header>

            <div className="sheet-content">
                <div className="main-stats">
                    <div className="hp-block">
                        <div className="current-hp">
                            HP: {player.currentHP} / {player.maxHP}
                        </div>
                        <div className="temp-hp">
                            Temporary HP: {player.tempHP || 0}
                        </div>
                    </div>

                    <div className="combat-stats">
                        <div className="armor-class">
                            AC: {player.armorClass}
                        </div>
                        <div className="initiative">
                            Initiative: +{calculateModifier(player.stats.dexterity)}
                        </div>
                        <div className="speed">
                            Speed: {player.speed}ft
                        </div>
                    </div>
                </div>

                <CharacterStats 
                    stats={player.stats}
                    readonly={true}
                />

                <CharacterProficiencies 
                    proficiencies={player.proficiencies}
                    stats={player.stats}
                    proficiencyBonus={proficiencyBonus}
                />

                <div className="features-traits">
                    <h3>Features & Traits</h3>
                    <ul>
                        {player.features?.map((feature, index) => (
                            <li key={index}>
                                <strong>{feature.name}:</strong> {feature.description}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CharacterSheet;