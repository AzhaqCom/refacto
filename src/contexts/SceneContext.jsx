import { createContext, useReducer, useContext } from 'react';

const SceneContext = createContext(null);

const initialSceneState = {
    currentScene: null,
    sceneHistory: [],
    sceneQueue: [],
    gameFlags: {},
    inventory: [],
    completedScenes: new Set()
};

const sceneReducer = (state, action) => {
    switch (action.type) {
        case 'START_SCENE':
            return {
                ...state,
                currentScene: action.payload,
                sceneHistory: [...state.sceneHistory, action.payload.id]
            };

        case 'COMPLETE_SCENE':
            return {
                ...state,
                completedScenes: new Set([...state.completedScenes, action.payload]),
                gameFlags: {
                    ...state.gameFlags,
                    ...action.payload.flags
                }
            };

        case 'ADD_REWARD':
            return {
                ...state,
                inventory: [...state.inventory, ...action.payload.items],
                gameFlags: {
                    ...state.gameFlags,
                    gold: (state.gameFlags.gold || 0) + (action.payload.gold || 0)
                }
            };

        default:
            return state;
    }
};

export const SceneProvider = ({ children }) => {
    const [state, dispatch] = useReducer(sceneReducer, initialSceneState);
    
    return (
        <SceneContext.Provider value={{ state, dispatch }}>
            {children}
        </SceneContext.Provider>
    );
};

export const useSceneContext = () => {
    const context = useContext(SceneContext);
    if (!context) {
        throw new Error('useSceneContext must be used within a SceneProvider');
    }
    return context;
};