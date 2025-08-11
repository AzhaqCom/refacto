import { createContext, useReducer, useContext } from 'react';

const GameContext = createContext(null);

const initialGameState = {
    gamePhase: 'character-selection',
    player: null,
    companion: null,
    combat: null,
    resources: {
        health: 0,
        spellSlots: {},
        abilities: {}
    }
};

const gameReducer = (state, action) => {
    switch (action.type) {
        case 'INITIALIZE_GAME':
            return initialGameState;
        
        case 'SET_PLAYER':
            return {
                ...state,
                player: action.payload
            };
        
        case 'START_COMBAT':
            return {
                ...state,
                phase: 'combat',
                combat: action.payload
            };
        
        case 'END_COMBAT':
            return {
                ...state,
                phase: 'exploration',
                combat: null
            };
        
        default:
            return state;
    }
};

export const GameProvider = ({ children }) => {
    const [state, dispatch] = useReducer(gameReducer, initialGameState);
    
    return (
        <GameContext.Provider value={{ state, dispatch }}>
            {children}
        </GameContext.Provider>
    );
};

export const useGameContext = () => {
    const context = useContext(GameContext);
    if (!context) {
        throw new Error('useGameContext must be used within a GameProvider');
    }
    return context;
};