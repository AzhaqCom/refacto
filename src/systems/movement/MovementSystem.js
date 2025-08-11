import { useCallback } from 'react';

export const useMovementSystem = (gridSize = { width: 8, height: 6 }) => {
  const validateMove = useCallback((entity, newPos, currentPositions) => {
    // Vérifie si la position est dans la grille
    if (newPos.x < 0 || newPos.x >= gridSize.width ||
        newPos.y < 0 || newPos.y >= gridSize.height) {
      return false;
    }

    // Vérifie si la position est occupée
    const isOccupied = Object.values(currentPositions).some(
      pos => pos.x === newPos.x && pos.y === newPos.y
    );

    if (isOccupied) return false;

    // Vérifie la distance de mouvement
    const currentPos = currentPositions[entity.id];
    const distance = calculateDistance(currentPos, newPos);
    
    return distance <= entity.speed;
  }, [gridSize]);

  return { validateMove };
};

const calculateDistance = (pos1, pos2) => {
  return Math.abs(pos1.x - pos2.x) + Math.abs(pos1.y - pos2.y);
};