// Function to clean "170 LBS" or "-120 LBS" into a pure number
function parseWeight(str) {
    if (!str) return 0;
    // Remove everything except numbers, decimal points, and minus signs
    const cleaned = str.replace(/[^-0-9.]/g, '');
    return parseFloat(cleaned);
}

const current = parseWeight(output.currentWeight);
const previous = parseWeight(output.previousWeight);
const actualChange = parseWeight(output.weightChange);

const expectedChange = current - previous;

// Store results back to output so they can be used in YAML
output.calculatedExpected = expectedChange;
output.isCalculationValid = (Math.abs(expectedChange - actualChange) < 0.1);

if (expectedChange === 0) {
    output.comparisonResult = "Plateaus are part of the process, they help to solidify the weight you have lost, maximize your effort to minimize the time you spend on a plateau";
} else if (expectedChange < 0) {
    output.comparisonResult = "If your weight is on the way down be sure to support your body in detox by being as consistent as possible with the plan";
} else {
    output.comparisonResult = "Your weight can be up for a variety of reasons that have nothing to do with real weight again";
}

// This log will appear in your Maestro console/logs
console.log(`Validation: ${current} - ${previous} = ${expectedChange} (App shows: ${actualChange})`);