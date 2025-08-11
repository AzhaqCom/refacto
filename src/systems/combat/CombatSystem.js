import { useCallback } from 'react';
import { rollDice } from '../../utils/dice/diceUtils'; 

export const useCombatSystem = () => {
  const initializeCombat = useCallback((participants) => {
    const turnOrder = participants
      .map(p => ({
        ...p,
        initiative: rollDice('1d20') + (p.dexterityModifier || 0)
      }))
      .sort((a, b) => b.initiative - a.initiative);

    const positions = generateInitialPositions(turnOrder);
    
    return {
      turnOrder,
      positions,
      round: 1,
      currentTurn: 0,
      phase: 'initiative'
    };
  }, []);

  return { initializeCombat };
};

const generateInitialPositions = (participants) => {
  const positions = {};
  
  participants.forEach((p, index) => {
    if (p.type === 'player') {
      positions[p.id] = { x: 1, y: 3 };
    } else if (p.type === 'companion') {
      positions[p.id] = { x: 1, y: 2 };
    } else {
      positions[p.id] = { x: 6, y: 2 + index };
    }
  });
  
  return positions;
};