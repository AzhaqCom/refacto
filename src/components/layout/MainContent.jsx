import React from 'react';
import { useGameContext } from '../../contexts/GameContext';
import { useSceneContext } from '../../contexts/SceneContext';
import CombatLog from '../combat/CombatLog';

const MainContent = () => {
    const { state: gameState } = useGameContext();
    const { state: sceneState } = useSceneContext();

    const renderCurrentScene = () => {
        if (!sceneState.currentScene) return null;

        switch (sceneState.currentScene.type) {
            case 'combat':
                return <CombatInterface />;
            case 'dialogue':
                return <DialogueScene scene={sceneState.currentScene} />;
            case 'text':
                return <TextScene scene={sceneState.currentScene} />;
            default:
                return null;
        }
    };

    return (
        <div className="main-content">
            <div className="scene-container">
                {renderCurrentScene()}
            </div>
            <CombatLog />
        </div>
    );
};

export default MainContent;