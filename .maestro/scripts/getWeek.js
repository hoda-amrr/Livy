// getWeek.js
const rawDayText = maestro.copiedText || "";
const matches = rawDayText.match(/\d+/);
const dayNumber = matches ? parseInt(matches[0], 10) : 1;

let calculatedTab = "Prep";
let baseDay = 1;

if (dayNumber > 7) {
    const weekIndex = Math.ceil((dayNumber - 7) / 7);
    calculatedTab = weekIndex.toString(); // "1", "2", etc.
    baseDay = 7 + ((weekIndex - 1) * 7) + 1; // Days 8, 15, 22...
} else {
    calculatedTab = "Prep";
    baseDay = 1;
}

// Generate the array of accumulative days that should be visible
// e.g., If dayNumber is 10 (Week 1), baseDay is 8. Visible days: ["Day 8", "Day 9", "Day 10"]
const visibleDaysList = [];
for (let d = baseDay; d <= dayNumber; d++) {
    visibleDaysList.push(`Day ${d}`);
}

// Initialize and save to global namespace
output.program = {};
output.program.currentDay = dayNumber;
output.program.targetTab = calculatedTab;
output.program.visibleDays = visibleDaysList; // Expose array to Maestro

console.log(`Current Day: ${dayNumber}`);
console.log(`Target Tab: ${calculatedTab}`);
console.log(`Expected Accumulative Days: ${JSON.stringify(visibleDaysList)}`);