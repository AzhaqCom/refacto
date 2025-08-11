// filepath: src/contexts/CombatContext.jsx
import { createContext, useReducer, useContext } from 'react';

const CombatContext = createContext(null);

const initialCombatState = {
    phase: 'inactive',
    turnOrder: [],
    currentTurn: 0,
    round: 1,
    positions: {},
    activeEffects: [],
    logs: []
};

const combatReducer = (state, action) => {
    switch (action.type) {
        case 'INITIALIZE_COMBAT':
            return {
                ...state,
                phase: 'initiative',
                turnOrder: action.payload.turnOrder,
                positions: action.payload.positions
            };
        
        case 'NEXT_TURN':
            return {
                ...state,
                currentTurn: (state.currentTurn + 1) % state.turnOrder.length,
                round: state.currentTurn + 1 >= state.turnOrder.length ? 
                    state.round + 1 : state.round
            };
        
        case 'ADD_COMBAT_LOG':
            return {
                ...state,
                logs: [...state.logs, action.payload]
            };

        case 'UPDATE_POSITION':
            return {
                ...state,
                positions: {
                    ...state.positions,
                    [action.payload.entityId]: action.payload.position
                }
            };

        case 'SET_PHASE':
            return {
                ...state,
                phase: action.payload
            };
        
        default:
            return state;
    }
};

export const CombatProvider = ({ children }) => {
    const [state, dispatch] = useReducer(combatReducer, initialCombatState);
    
    return (
        <CombatContext.Provider value={{ state, dispatch }}>
            {children}
        </CombatContext.Provider>
    );
};

export const useCombatContext = () => {
    const context = useContext(CombatContext);
    if (!context) {
        throw new Error('useCombatContext must be used within a CombatProvider');
    }
    return context;
};