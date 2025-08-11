import { useCallback } from 'react';
import { useSceneContext } from '../../contexts/SceneContext';

export const useSceneSystem = () => {
    const { state, dispatch } = useSceneContext();

    const startScene = useCallback((sceneData) => {
        const scene = {
            ...sceneData,
            startedAt: Date.now()
        };

        dispatch({ type: 'START_SCENE', payload: scene });

        if (scene.onStart) {
            scene.onStart(state.gameFlags);
        }
    }, [dispatch, state.gameFlags]);

    const completeScene = useCallback((sceneId, choices = {}) => {
        const currentScene = state.currentScene;
        
        if (currentScene?.id !== sceneId) return;

        // Gérer les effets de la scène
        const effects = currentScene.getEffects?.(choices, state.gameFlags) || {};
        
        dispatch({ 
            type: 'COMPLETE_SCENE',
            payload: {
                id: sceneId,
                flags: effects.flags || {},
            }
        });

        // Gérer les récompenses
        if (effects.rewards) {
            dispatch({
                type: 'ADD_REWARD',
                payload: effects.rewards
            });
        }

        // Déterminer la prochaine scène
        const nextSceneId = currentScene.getNextScene?.(choices, state.gameFlags);
        if (nextSceneId) {
            // Charger la prochaine scène
            loadScene(nextSceneId);
        }
    }, [state.currentScene, state.gameFlags]);

    return {
        currentScene: state.currentScene,
        completedScenes: state.completedScenes,
        gameFlags: state.gameFlags,
        startScene,
        completeScene
    };
};