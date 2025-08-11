import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameContext } from '../../contexts/GameContext';
import { initializeCharacter } from '../../utils/characterUtils';
import CharacterStats from './CharacterStats';
import CharacterPortrait from './CharacterPortrait';

const CharacterCreation = () => {
    const navigate = useNavigate();
    const { dispatch } = useGameContext();
    const [error, setError] = useState('');
    const [character, setCharacter] = useState({
        name: '',
        class: '',
        race: '',
        stats: {
            strength: 10,
            dexterity: 10,
            constitution: 10,
            intelligence: 10,
            wisdom: 10,
            charisma: 10
        },
        portrait: null
    });

    const validateCharacter = () => {
        if (!character.name.trim()) return 'Name is required';
        if (!character.class) return 'Class is required';
        if (!character.race) return 'Race is required';
        return '';
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationError = validateCharacter();
        if (validationError) {
            setError(validationError);
            return;
        }

        // Add default proficiencies and create initialized character
        const baseCharacter = {
            ...character,
            proficiencies: {
                fighter: ['Athletics', 'Intimidation'],
                wizard: ['Arcana', 'Investigation'],
                rogue: ['Stealth', 'Sleight of Hand']
            }[character.class] || [],
            speed: character.race === 'dwarf' ? 25 : 30,
        };

        const initializedCharacter = initializeCharacter(baseCharacter);
        
        dispatch({
            type: 'SET_PLAYER',
            payload: initializedCharacter
        });

        navigate('/game');
    };

    return (
        <div className="character-creation">
            <form onSubmit={handleSubmit}>
                {error && <div className="error-message">{error}</div>}
                
                <input
                    type="text"
                    value={character.name}
                    onChange={e => setCharacter({ ...character, name: e.target.value })}
                    placeholder="Character Name"
                />

                <select
                    value={character.class}
                    onChange={e => setCharacter({ ...character, class: e.target.value })}
                >
                    <option value="">Select Class</option>
                    <option value="fighter">Fighter</option>
                    <option value="wizard">Wizard</option>
                    <option value="rogue">Rogue</option>
                </select>

                <select
                    value={character.race}
                    onChange={e => setCharacter({ ...character, race: e.target.value })}
                >
                    <option value="">Select Race</option>
                    <option value="human">Human</option>
                    <option value="elf">Elf</option>
                    <option value="dwarf">Dwarf</option>
                </select>

                <CharacterStats
                    stats={character.stats}
                    onStatsChange={stats => setCharacter({ ...character, stats })}
                />

                <CharacterPortrait
                    portrait={character.portrait}
                    onPortraitChange={portrait => setCharacter({ ...character, portrait })}
                />

                <button 
                    type="submit"
                    disabled={!character.name || !character.class || !character.race}
                >
                    Create Character
                </button>
            </form>
        </div>
    );
};

export default CharacterCreation;