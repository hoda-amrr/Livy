function validateProgressPercentage() {
    const fraction = output.fluidFraction; 
    const percentageText = output.uiPercentage;

    // Clean UI percentage (removes % and extracts pure numbers)
    const uiVal = parseInt(percentageText.replace(/[^\d]/g, ''), 10);

    // Split the fraction text by the literal slash character '/'
    const parts = fraction.split('/');
    
    if (parts.length === 2) {
        // Strip out commas, units (OZ/ML), and spaces from both numbers
        const consumedStr = parts[0].replace(/[^\d]/g, '');
        const goalStr = parts[1].replace(/[^\d]/g, '');

        const consumed = parseInt(consumedStr, 10);
        const goal = parseInt(goalStr, 10);
        
        if (goal > 0) {
            // Verified: Enforce rounding up to match application design
            // (250 / 3000) * 100 = 8.333... -> Math.ceil yields exactly 9
            const expected = Math.ceil((consumed / goal) * 100); 
            
            output.expectedValue = expected; 
            output.actualValue = uiVal;
            output.isCorrect = (expected === uiVal);
            output.calcDebug = `Consumed: ${consumed}, Goal: ${goal}, Expected: ${expected}%, Actual: ${uiVal}%`;
            return;
        }
    }
    
    output.isCorrect = false;
    output.calcDebug = `Parsing Error: Could not process numbers from fraction: "${fraction}"`;
}

validateProgressPercentage();