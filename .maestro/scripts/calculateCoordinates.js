// 1. Safe Screen Detection
const screenWidth = (maestro && maestro.screen) ? maestro.screen.width : 1080;
const screenHeight = (maestro && maestro.screen) ? maestro.screen.height : 2300;

// 2. Access the variable directly (Maestro injects 'env' keys into global scope)
// We use a fallback just in case the variable is missing
const selectedLevel = (typeof LEVEL !== 'undefined') ? LEVEL : "Moderate";

// 3. Vertical Logic
output.targetY = Math.round(screenHeight * 0.34);

// 4. Horizontal Logic
const xPercentages = {
    "Easy": 0.10,
    "Moderate": 0.50,
    "Intense": 0.90
};

const selectedPercent = xPercentages[selectedLevel] || 0.50;
output.targetX = Math.round(screenWidth * selectedPercent);

// Optional: For debugging in the Maestro console
console.log(`Calculated for ${selectedLevel}: ${output.targetX},${output.targetY}`);