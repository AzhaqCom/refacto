import React, { useState } from 'react';
import { useSceneContext } from '../../contexts/SceneContext';
import { useGameContext } from '../../contexts/GameContext';

const DialogueScene = ({ scene }) => {
    const { dispatch: sceneDispatch } = useSceneContext();
    const { state: gameState } = useGameContext();
    const [selectedChoice, setSelectedChoice] = useState(null);

    const handleChoice = (choice) => {
        setSelectedChoice(choice);
        
        if (choice.effect) {
            choice.effect(gameState);
        }

        sceneDispatch({
            type: 'COMPLETE_SCENE',
            payload: {
                id: scene.id,
                choice: choice.id
            }
        });
    };

    return (
        <div className="dialogue-scene">
            <div className="dialogue-content">
                <p className="dialogue-text">{scene.content}</p>
                
                <div className="dialogue-choices">
                    {scene.choices.map(choice => (
                        <button
                            key={choice.id}
                            onClick={() => handleChoice(choice)}
                            disabled={selectedChoice || 
                                (choice.requires && !choice.requires(gameState))}
                            className={`choice-button ${
                                selectedChoice === choice ? 'selected' : ''
                            }`}
                        >
                            {choice.text}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DialogueScene;