export { combatScenes } from './combatScenes';
export { dialogueScenes } from './dialogueScenes';
export { TextScene } from './TextScene';

export const allScenes = {
    ...combatScenes,
    ...dialogueScenes,
    ...questScenes
};