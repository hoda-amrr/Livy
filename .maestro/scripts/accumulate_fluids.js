// accumulate_fluids.js

// 1. Initialize output namespace and accumulator state if missing
output.fluidState = output.fluidState || {
    totalIntakeOz: 0
};

// 2. Read env parameters directly from global scope (fallback if not provided)
// In Maestro JS, 'env:' variables from YAML are exposed directly as global identifiers
const entryType = typeof ENTRY_TYPE !== "undefined" ? ENTRY_TYPE : "REGULAR"; 
const rawAmount = typeof FLUID_AMOUNT !== "undefined" ? FLUID_AMOUNT : "0";

// 3. Parse integer amount (handles strings like "350", "350 OZ", or 350)
const amountNum = parseInt(rawAmount.toString().replace(/\D/g, ""), 10) || 0;

// 4. Accumulate according to business logic
if (entryType === "ALCOHOL") {
    // Alcohol dehydrates / reduces total intake balance
    output.fluidState.totalIntakeOz -= amountNum;
} else {
    // Regular and Other fluids increase total intake
    output.fluidState.totalIntakeOz += amountNum;
}

// Clamp total intake at 0 (app doesn't show negative fluid intake)
if (output.fluidState.totalIntakeOz < 0) {
    output.fluidState.totalIntakeOz = 0;
}

// 5. Format number with standard commas (e.g., 1002 -> "1,002 OZ", 450 -> "450 OZ")
const formattedNumber = output.fluidState.totalIntakeOz.toLocaleString("en-US");
output.formattedTotalIntake = `${formattedNumber} OZ`;

console.log(`[Fluid Accumulator] Type: ${entryType} | Amount: ${amountNum} OZ | Total Intake: ${output.formattedTotalIntake}`);