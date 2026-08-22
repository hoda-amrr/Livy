// accumulate_tracker.js

// 1. Determine Tracking Domain (default to "MOVEMENT" or read from env)
const domain = typeof TRACKER_DOMAIN !== "undefined" ? TRACKER_DOMAIN : "MOVEMENT"; // "MOVEMENT" | "FLUID"
const entryType = typeof ENTRY_TYPE !== "undefined" ? ENTRY_TYPE : "REGULAR"; 
const rawAmount = typeof AMOUNT !== "undefined" ? AMOUNT : (typeof FLUID_AMOUNT !== "undefined" ? FLUID_AMOUNT : "0");
const unitSuffix = typeof UNIT_SUFFIX !== "undefined" ? UNIT_SUFFIX : (domain === "MOVEMENT" ? "MINS" : "OZ");

// 2. Initialize domain-specific output namespace dynamically
const stateKey = domain === "MOVEMENT" ? "movementState" : "fluidState";
const outputVarName = domain === "MOVEMENT" ? "formattedTotalMovement" : "formattedTotalIntake";

output[stateKey] = output[stateKey] || {
    totalValue: 0
};

// 3. Parse integer numeric value from string (e.g., "45", "45 MINS", "45 mins" -> 45)
const amountNum = parseInt(rawAmount.toString().replace(/\D/g, ""), 10) || 0;

// 4. Calculate Accumulation Logic
if (entryType === "ALCOHOL" && domain === "FLUID") {
    output[stateKey].totalValue -= amountNum;
} else {
    output[stateKey].totalValue += amountNum;
}

if (output[stateKey].totalValue < 0) {
    output[stateKey].totalValue = 0;
}

// 5. Format number with standard commas & append unit (e.g., 85 -> "85 MINS", 1002 -> "1,002 MINS")
const formattedNumber = output[stateKey].totalValue.toLocaleString("en-US");
output[outputVarName] = `${formattedNumber} ${unitSuffix}`;

console.log(`[${domain} Accumulator] Type: ${entryType} | Added: ${amountNum} ${unitSuffix} | Total: ${output[outputVarName]}`);