import React from 'react';
import { useNavigate } from 'react-router-dom';
import PresetCharacterCard from './PresetCharacterCard';
import { useGameContext } from '../../contexts/GameContext';
import { initializeCharacter } from '../../utils/characterUtils';

const CharacterSelect = () => {
    const navigate = useNavigate();
    const { dispatch } = useGameContext();

    const presetCharacters = [
        {
            id: 'fighter-1',
            name: 'Valiant Knight',
            class: 'fighter',
            race: 'human',
            level: 1,
            stats: {
                strength: 16,
                dexterity: 12,
                constitution: 14,
                intelligence: 10,
                wisdom: 11,
                charisma: 13
            },
            proficiencies: ['Athletics', 'Intimidation']
        },
        // ... other preset characters
    ];

    const handleSelectPreset = (character) => {
        const initializedCharacter = initializeCharacter(character);
        dispatch({
            type: 'SET_PLAYER',
            payload: initializedCharacter
        });
        navigate('/game');
    };

    return (
        <div className="character-select">
            <h1>Choose Your Hero</h1>
            
            <div className="preset-characters">
                {presetCharacters.map(char => (
                    <PresetCharacterCard
                        key={char.id}
                        character={char}
                        onSelect={() => handleSelectPreset(char)}
                    />
                ))}
            </div>

            <div className="create-new">
                <button onClick={() => navigate('/create')}>
                    Create Custom Character
                </button>
            </div>
        </div>
    );
};

export default CharacterSelect;