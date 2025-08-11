import React from 'react';
import { useCombatContext } from '../../contexts/CombatContext';

const TurnOrder = () => {
    const { state } = useCombatContext();
    const { turnOrder, currentTurn } = state;

    return (
        <div className="turn-order">
            <h3>Turn Order</h3>
            <div className="turn-list">
                {turnOrder.map((entity, index) => (
                    <div 
                        key={entity.id || index}
                        className={`turn-item ${index === currentTurn ? 'active' : ''} ${entity.type}`}
                    >
                        <span className="initiative">
                            {entity.initiative}
                        </span>
                        <span className="name">
                            {entity.name}
                        </span>
                        {entity.currentHP <= 0 && (
                            <span className="status defeated">
                                Defeated
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TurnOrder;