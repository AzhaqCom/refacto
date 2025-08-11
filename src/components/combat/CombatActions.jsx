import React from 'react';
import { useCombatContext } from '../../contexts/CombatContext';

const CombatActions = () => {
  const { state, dispatch } = useCombatContext();
  const currentEntity = state.turnOrder[state.currentTurn];

  const handleMove = () => {
    dispatch({ type: 'SET_ACTION_MODE', payload: 'movement' });
  };

  const handleAttack = () => {
    dispatch({ type: 'SET_ACTION_MODE', payload: 'attack' });
  };

  return (
    <div className="combat-actions">
      <button onClick={handleMove}>Move</button>
      <button onClick={handleAttack}>Attack</button>
      {currentEntity?.spells && (
        <button onClick={() => dispatch({ type: 'SET_ACTION_MODE', payload: 'cast' })}>
          Cast Spell
        </button>
      )}
    </div>
  );
};

export default CombatActions;