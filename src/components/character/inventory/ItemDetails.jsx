import React from 'react';

const ItemDetails = ({ item, onUse, onDrop, onClose }) => {
    return (
        <div className="item-details">
            <header>
                <h3>{item.name}</h3>
                <button className="close-btn" onClick={onClose}>&times;</button>
            </header>
            
            <div className="item-properties">
                <p className="item-description">{item.description}</p>
                <div className="item-stats">
                    {item.type === 'weapon' && (
                        <>
                            <span>Damage: {item.damage}</span>
                            <span>Type: {item.damageType}</span>
                        </>
                    )}
                    <span>Weight: {item.weight}lb</span>
                    <span>Value: {item.value}g</span>
                </div>
            </div>

            <div className="item-actions">
                {item.usable && (
                    <button onClick={() => onUse(item)}>
                        {item.equipped ? 'Unequip' : 'Use'}
                    </button>
                )}
                <button 
                    className="danger"
                    onClick={() => {
                        if (window.confirm('Are you sure you want to drop this item?')) {
                            onDrop(item);
                        }
                    }}
                >
                    Drop
                </button>
            </div>
        </div>
    );
};

export default ItemDetails;