/**
 * collect_fluid_entries.js
 *
 * Called repeatedly during scroll to collect fluid entry amounts from visible cards.
 * Parses the raw scraped text block and extracts all OZ values (positive and negative).
 *
 * Input:
 *   output.scrapedText     → raw text copied from screen (may contain multiple OZ values)
 *   output.collectedRaw    → running comma-separated string of all collected amounts so far
 *   output.collectedSet    → stringified JSON array used for deduplication by "amount|time" key
 *
 * Output:
 *   output.collectedRaw    → updated with newly found unique entries
 *   output.collectedSet    → updated dedup registry
 */

function collectFluidEntries() {
    var scraped     = output.scrapedText  || "";
    var collectedRaw = output.collectedRaw || "";
    var setRaw      = output.collectedSet  || "[]";

    var seen;
    try {
        seen = JSON.parse(setRaw);
    } catch (e) {
        seen = [];
    }

    // Match all OZ values including negative: "-100 OZ", "50 OZ", "300 OZ"
    var pattern = /-?\d+(\.\d+)?\s*OZ/g;
    var matches = scraped.match(pattern) || [];

    matches.forEach(function(match) {
        var key = match.trim().replace(/\s+/g, "");
        // Deduplicate: skip if already captured this exact value+position key
        if (seen.indexOf(key) === -1) {
            seen.push(key);
            var amount = parseFloat(match.replace(/[^\d.\-]/g, ""));
            if (!isNaN(amount)) {
                collectedRaw = collectedRaw === ""
                    ? String(amount)
                    : collectedRaw + "," + String(amount);
            }
        }
    });

    output.collectedRaw  = collectedRaw;
    output.collectedSet  = JSON.stringify(seen);
}

collectFluidEntries();