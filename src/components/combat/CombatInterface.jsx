import React from 'react';
import CombatGrid from './CombatGrid';
import CombatActions from './CombatActions';
import CombatLog from './CombatLog';
import TurnOrder from './TurnOrder';

const CombatInterface = () => {
  return (
    <div className="combat-interface">
      <div className="combat-main">
        <TurnOrder />
        <CombatGrid />
      </div>
      <div className="combat-sidebar">
        <CombatActions />
        <CombatLog />
      </div>
    </div>
  );
};

export default CombatInterface;