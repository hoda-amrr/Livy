// accumulate_food_percentage.js

const TOTAL_ITEMS = 12;
const itemCount = typeof ITEM_COUNT !== "undefined" ? parseInt(ITEM_COUNT, 10) : 0;

output.foodState = output.foodState || { itemsLogged: 0 };
output.foodState.itemsLogged += itemCount;

const percentage = Math.ceil((output.foodState.itemsLogged / TOTAL_ITEMS) * 100);
output.formattedTotalFood = `${percentage}%`;

console.log(`[FOOD Accumulator] Items logged: +${itemCount} | Total: ${output.foodState.itemsLogged}/${TOTAL_ITEMS} | ${output.formattedTotalFood}`);
