import React, { useState } from 'react';
import { useGameContext } from '../../contexts/GameContext';
import CharacterSheet from '../character/sheet/CharacterSheet';
import CharacterInventory from '../character/inventory/CharacterInventory';

const Sidebar = () => {
    const { state } = useGameContext();
    const { player } = state;
    const [activeTab, setActiveTab] = useState('character'); // 'character' or 'inventory'

    if (!player) return null;

    return (
        <div className="sidebar">
            <div className="sidebar-tabs">
                <button 
                    className={`tab ${activeTab === 'character' ? 'active' : ''}`}
                    onClick={() => setActiveTab('character')}
                >
                    Character
                </button>
                <button 
                    className={`tab ${activeTab === 'inventory' ? 'active' : ''}`}
                    onClick={() => setActiveTab('inventory')}
                >
                    Inventory
                </button>
            </div>

            <div className="sidebar-content">
                {activeTab === 'character' ? (
                    <CharacterSheet />
                ) : (
                    <CharacterInventory />
                )}
            </div>
        </div>
    );
};

export default Sidebar;