// 1. Helper to turn " -109.44 LBS" into -109.44 (number)
const parseWeight = (str) => {
    if (!str) return 0;
    // Keep digits, dots, and the minus sign
    const cleaned = str.replace(/[^\d.-]/g, '');
    return parseFloat(cleaned);
};

const current = parseWeight(env.CURR);
const previous = parseWeight(env.PREV);
const changeFromUI = parseWeight(env.CHANGE);

// 2. Calculate what the change SHOULD be
// Math: Current - Previous = Change
const expectedChange = parseFloat((current - previous).toFixed(2));

console.log(`Checking: Current(${current}) - Previous(${previous}) = Expected(${expectedChange}) vs UI(${changeFromUI})`);

// 3. Validation Logic
if (current === previous) {
    if (changeFromUI !== 0) {
        throw new Error(`Validation Failed: Weights are equal, but UI shows change of ${changeFromUI} instead of 0`);
    }
} 
else if (current < previous) {
    if (changeFromUI >= 0) {
        throw new Error(`Validation Failed: Current is lower, but change is not negative (Got: ${changeFromUI})`);
    }
    if (changeFromUI !== expectedChange) {
        throw new Error(`Math Error: Expected negative ${expectedChange}, but UI shows ${changeFromUI}`);
    }
} 
else if (current > previous) {
    if (changeFromUI <= 0) {
        throw new Error(`Validation Failed: Current is higher, but change is not positive (Got: ${changeFromUI})`);
    }
    if (changeFromUI !== expectedChange) {
        throw new Error(`Math Error: Expected positive ${expectedChange}, but UI shows ${changeFromUI}`);
    }
}

output.status = "Weight comparison validated successfully!";