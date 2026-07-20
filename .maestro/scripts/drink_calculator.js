
// // 1. Initialize an array to simulate user adding drinks
// // Each object represents a logged drink in milliliters (ml)
// const drinksLogged = [
//     { type: "Water", amount: 250 },
//     { type: "Alcohol", amount: 100 },
//     { type: "Water", amount: 100 }
// ];

// // 2. Calculate the total using Array.prototype.reduce
// const totalDrinksAmount = drinksLogged.reduce((accumulator, currentDrink) => {
//     return accumulator + currentDrink.amount;
// }, 0);

// // 3. Define the target goal
// const targetGoal = 1000; 

// // 4. Expose the calculated variables to Maestro's output scope
// output.totalLogged = totalDrinksAmount.toString(); // e.g., "500"
// output.targetGoal = targetGoal.toString();          // e.g., "1000"

// // Optional: If the app joins them with a slash (e.g., "500 / 1000 ml")
// output.combinedProgressText = `${totalDrinksAmount}/${targetGoal} ML`;


const dynamicDrinks = [300, 150]; 

// Calculate the total sum
const dynamicTotal = dynamicDrinks.reduce((sum, amt) => sum + amt, 0);

// Export variables to Maestro
output.drink1 = dynamicDrinks[0].toString();
output.drink2 = dynamicDrinks[1].toString();
output.totalLogged = dynamicTotal.toString();