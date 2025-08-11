import React from 'react';
import EntityToken from './EntityToken'; // Composant à créer
const GridSquare = ({ position, entity, isHighlighted, onClick }) => {
  return (
    <div 
      className={`grid-square ${isHighlighted ? 'highlighted' : ''} ${entity ? 'occupied' : ''}`}
      onClick={() => onClick?.(position)}
    >
      {entity && <EntityToken entity={entity} />}
    </div>
  );
};

export default GridSquare;