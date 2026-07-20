function validateFluidTarget() {
    const text = output.fluidTarget;          // e.g. "750/1000 OZ"
    const expectedTarget = parseInt(output.expectedTarget, 10);

    // Match "consumed/target" pattern
    const match = text.match(/(\d+)\/(\d+)/);

    if (!match) {
        output.isTargetCorrect = false;
        output.debugMessage = `Could not parse target text: ${text}`;
        return;
    }

    const actualTarget = parseInt(match[2], 10); // 2nd group = target/goal
    output.actualTarget = actualTarget;
    output.isTargetCorrect = (actualTarget === expectedTarget);
    output.debugMessage = `Expected target: ${expectedTarget}, Actual target: ${actualTarget} (raw: "${text}")`;
}

validateFluidTarget();