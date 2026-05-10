// parseProgress.js

// Ensure we have strings to work with
var pText = output.percentText || "0%";
var fText = output.fractionText || "0/3000 ML";

// 1. Extract Percentage (handles "9%", "9.0%", or "Progress: 9%")
var pMatch = pText.match(/(\d+(\.\d+)?)/);
output.currentPercent = pMatch ? parseFloat(pMatch[1]) : 0;

// 2. Extract Volume (handles "250/3000 ML" or "250 ML")
// We split by "/" to get the current vs target
var parts = fText.split('/');
var vMatch = parts[0].match(/(\d+)/);
output.currentVolume = vMatch ? parseInt(vMatch[1]) : 0;

// 3. Extract Target (the number after the slash)
if (parts.length > 1) {
    var tMatch = parts[1].match(/(\d+)/);
    output.targetVolume = tMatch ? parseInt(tMatch[1]) : 3000;
} else {
    output.targetVolume = 3000;
}