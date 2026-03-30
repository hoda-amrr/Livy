// Map your labels to the relative X-axis percentage of the SeekBar
const levels = {
    "Easy": "10%",
    "Moderate": "50%",
    "Intense": "90%"
};

// Set the target based on a variable passed from the YAML
output.targetX = levels[args.level] || "50%";