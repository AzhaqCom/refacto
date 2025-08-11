import React from 'react';
import MainContent from './MainContent';
import Sidebar from './Sidebar';
import CombatLog from '../combat/CombatLog';
import { useGameContext } from '../../contexts/GameContext';

const GameContainer = () => {
    const { state } = useGameContext();
    const { player } = state;

    if (!player) {
        return null; // Redirige vers la sélection de personnage
    }

    return (
        <div className="game-container">
            <div className="main-content">
                <div className="scene-container">
                    {/* La scène courante sera rendue ici */}
                </div>
                <CombatLog />
            </div>
            <Sidebar />
        </div>
    );
};

export default GameContainer;