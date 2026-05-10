// intentions_data.js
output.goals = [
  "Drink 3L of water today",
  "Complete my 30-minute walk",
  "Practice mindful eating"
];

// Explicitly export the count to avoid .length issues in YAML
output.goalsCount = output.goals.length;
output.index = 0