import React from 'react';
import { useCombatContext } from '../../contexts/CombatContext';
import GridSquare from './GridSquare';

const CombatGrid = () => {
  const { state } = useCombatContext();
  const GRID_SIZE = { width: 8, height: 6 };
  // Ajouter la fonction manquante
  const getEntityAtPosition = (x, y, positions) => {
    const entityId = Object.entries(positions).find(
      ([_, pos]) => pos.x === x && pos.y === y
    )?.[0];
    return entityId || null;
  };
  const renderSquares = () => {
    const squares = [];
    for (let y = 0; y < GRID_SIZE.height; y++) {
      for (let x = 0; x < GRID_SIZE.width; x++) {
        squares.push(
          <GridSquare
            key={`${x}-${y}`}
            position={{ x, y }}
            entity={getEntityAtPosition(x, y, state.positions)}
          />
        );
      }
    }
    return squares;
  };

  return (
    <div className="combat-grid">
      {renderSquares()}
    </div>
  );
};

export default CombatGrid;