// movementLogic.js

function validateMovementPercentage() {
    // 1. Retrieve the separated text values captured from Maestro
    const currentRaw = output.movementCurrent; // e.g., "15" or "0"
    const goalRaw = output.movementGoal;       // e.g., "/30 MINS"
    const uiPercentageRaw = output.uiPercentage; // e.g., "50%"

    // 2. Sanitize data using regular expressions to isolate pure digits
    const currentVal = parseInt(currentRaw.replace(/[^\d]/g, ''), 10);
    const goalVal = parseInt(goalRaw.replace(/[^\d]/g, ''), 10);
    const uiPercentageVal = parseInt(uiPercentageRaw.replace(/[^\d]/g, ''), 10);

    // 3. Prevent Division by Zero errors if tracker is fresh/unconfigured
    if (!goalVal || goalVal === 0) {
        output.expectedValue = 0;
        output.actualValue = uiPercentageVal;
        output.isCorrect = (uiPercentageVal === 0);
        return;
    }

    // 4. Calculate Expected Percentage using Ceiling Rounding (Round Up)
    // Example: 15 / 30 = 0.5 * 100 = 50%
    const calculated = Math.ceil((currentVal / goalVal) * 100);

    // 5. Explicitly assign values back to Maestro's global output scope
    output.expectedValue = calculated;
    output.actualValue = uiPercentageVal;
    output.isCorrect = (calculated === uiPercentageVal);
    output.debugMessage = `Current: ${currentVal}min, Goal: ${goalVal}min | Expected: ${calculated}%, UI Displayed: ${uiPercentageVal}%`;
}

validateMovementPercentage();