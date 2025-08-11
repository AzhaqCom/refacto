export const calculateMaxHP = (character) => {
    const baseHP = {
        fighter: 10,
        wizard: 6,
        rogue: 8
    }[character.class] || 8;

    const constitutionModifier = Math.floor((character.stats.constitution - 10) / 2);
    return baseHP + constitutionModifier;
};

export const calculateModifier = (stat) => {
    return Math.floor((stat - 10) / 2);
};

export const initializeCharacter = (baseCharacter) => {
    return {
        ...baseCharacter,
        id: Date.now().toString(),
        maxHP: calculateMaxHP(baseCharacter),
        currentHP: calculateMaxHP(baseCharacter),
        level: baseCharacter.level || 1,
        experience: 0,
        gold: 0,
        inventory: []
    };
};