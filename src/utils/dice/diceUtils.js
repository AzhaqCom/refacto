export const rollDice = (diceNotation) => {
  const [count, sides] = diceNotation.split('d').map(Number);
  let total = 0;
  
  for (let i = 0; i < count; i++) {
    total += Math.floor(Math.random() * sides) + 1;
  }
  
  return total;
};

export const rollWithAdvantage = () => {
  const roll1 = rollDice('1d20');
  const roll2 = rollDice('1d20');
  return Math.max(roll1, roll2);
};

export const rollWithDisadvantage = () => {
  const roll1 = rollDice('1d20');
  const roll2 = rollDice('1d20');
  return Math.min(roll1, roll2);
};