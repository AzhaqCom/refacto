import React from 'react';

const EntityToken = ({ entity }) => {
    const getTokenColor = () => {
        switch (entity.type) {
            case 'player':
                return '#4a90e2';
            case 'companion':
                return '#2ecc71';
            case 'enemy':
                return '#e74c3c';
            default:
                return '#95a5a6';
        }
    };

    const getInitials = (name) => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div 
            className={`entity-token ${entity.type} ${entity.currentHP <= 0 ? 'defeated' : ''}`}
            style={{ 
                '--token-color': getTokenColor(),
            }}
        >
            <span className="token-initials">{getInitials(entity.name)}</span>
            {entity.currentHP <= 0 && <span className="defeated-marker">×</span>}
        </div>
    );
};

export default EntityToken;