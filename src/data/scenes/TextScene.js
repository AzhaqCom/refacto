import React, { useState, useEffect } from 'react';
import { useSceneContext } from '../../contexts/SceneContext';

const TextScene = ({ scene }) => {
    const { dispatch } = useSceneContext();
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsComplete(true);
        }, scene.duration || 3000);

        return () => clearTimeout(timer);
    }, [scene]);

    const handleContinue = () => {
        dispatch({
            type: 'COMPLETE_SCENE',
            payload: { id: scene.id }
        });
    };

    return (
        <div className="text-scene">
            <div className="scene-content">
                <p className="scene-text">{scene.content}</p>
                
                {isComplete && (
                    <button 
                        className="continue-button"
                        onClick={handleContinue}
                    >
                        Continue
                    </button>
                )}
            </div>
        </div>
    );
};

export default TextScene;