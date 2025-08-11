import React from 'react';

const InventorySlot = ({ item, onSelect, isSelected }) => {
    return (
        <div 
            className={`inventory-slot ${isSelected ? 'selected' : ''} ${item.equipped ? 'equipped' : ''}`}
            onClick={() => onSelect(item)}
        >
            <div className="item-icon">
                {item.icon || '?'}
            </div>
            <div className="item-info">
                <span className="item-name">{item.name}</span>
                {item.quantity > 1 && <span className="item-quantity">x{item.quantity}</span>}
            </div>
        </div>
    );
};

export default InventorySlot;