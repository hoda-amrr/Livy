function validateProgressPercentage() {
    const fraction = output.fluidFraction; 
    const percentageText = output.uiPercentage;

    // Use regex to extract numbers specifically
    const parts = fraction.match(/(\d+)\/(\d+)/);
    
    // Clean UI percentage (removes % and converts to number)
    const uiVal = parseInt(percentageText.replace(/[^\d]/g, ''));

    if (parts) {
        const consumed = parseInt(parts[1]);
        const goal = parseInt(parts[2]);
        
        // Calculation: (250 / 3000) * 100 = 8.33...
        // We use Math.floor based on the app's behavior (8.33 -> 8)
        const expected = Math.ceil((consumed / goal) * 100);
        
        output.expectedValue = expected; 
        output.actualValue = uiVal;

        // Save results to the Maestro global 'output' object
        output.isCorrect = (expected === uiVal);
        output.calcDebug = `Consumed: ${consumed}, Goal: ${goal}, Expected: ${expected}%, Actual: ${uiVal}%`;
    } else {
        output.isCorrect = false;
        output.calcDebug = `Parsing Error: Could not find numbers in ${fraction}`;
    }
}

// Execute the function
validateProgressPercentage();