import React, { useState } from 'react';
import { useGameContext } from '../../../contexts/GameContext';
import InventorySlot from './InventorySlot';
import ItemDetails from './ItemDetails';

const CharacterInventory = () => {
    const { state, dispatch } = useGameContext();
    const { player } = state;
    const [selectedItem, setSelectedItem] = useState(null);

    const handleItemUse = (item) => {
        switch (item.type) {
            case 'potion':
                dispatch({
                    type: 'USE_ITEM',
                    payload: {
                        itemId: item.id,
                        effect: () => {
                            dispatch({
                                type: 'HEAL_CHARACTER',
                                payload: item.healAmount
                            });
                        }
                    }
                });
                break;
            case 'weapon':
                dispatch({
                    type: 'EQUIP_ITEM',
                    payload: item.id
                });
                break;
            default:
                break;
        }
    };

    const handleItemDrop = (item) => {
        dispatch({
            type: 'REMOVE_ITEM',
            payload: item.id
        });
    };

    const calculateWeight = () => {
        return player.inventory.reduce((total, item) => {
            return total + (item.weight * item.quantity);
        }, 0);
    };

    return (
        <div className="character-inventory">
            <div className="inventory-header">
                <h3>Inventory</h3>
                <div className="weight-tracker">
                    Weight: {calculateWeight()} / {player.maxCarryWeight}
                </div>
                <div className="currency">
                    Gold: {player.gold}
                </div>
            </div>

            <div className="inventory-grid">
                {player.inventory.map((item) => (
                    <InventorySlot
                        key={item.id}
                        item={item}
                        onSelect={() => setSelectedItem(item)}
                        isSelected={selectedItem?.id === item.id}
                    />
                ))}
            </div>

            {selectedItem && (
                <ItemDetails
                    item={selectedItem}
                    onUse={handleItemUse}
                    onDrop={handleItemDrop}
                    onClose={() => setSelectedItem(null)}
                />
            )}
        </div>
    );
};

export default CharacterInventory;