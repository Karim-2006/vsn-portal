// Helper to robustly parse various date formats
export const parseDate = (dateStr) => {
    if (!dateStr)
        return new Date();
    // Try standard Date constructor first if it's ISO format
    if (dateStr.includes('T') || dateStr.includes('-')) {
        const date = new Date(dateStr);
        if (!isNaN(date.getTime()))
            return date;
    }
    // Try parsing DD/MM/YYYY or DD-MM-YYYY or MM/DD/YYYY
    const parts = dateStr.split(/[-/.]/);
    if (parts.length === 3) {
        let day, month, year;
        // Case: YYYY/MM/DD
        if (parts[0].length === 4) {
            year = parseInt(parts[0]);
            month = parseInt(parts[1]) - 1;
            day = parseInt(parts[2]);
        }
        // Case: DD/MM/YYYY or MM/DD/YYYY
        else if (parts[2].length === 4) {
            year = parseInt(parts[2]);
            const p0 = parseInt(parts[0]);
            const p1 = parseInt(parts[1]);
            // Ambiguity check: If p1 > 12, p1 must be day, so p0 is month.
            if (p1 > 12) {
                month = p0 - 1;
                day = p1;
            }
            // If p0 > 12, p0 must be day.
            else if (p0 > 12) {
                day = p0;
                month = p1 - 1;
            }
            // If both <= 12, assume DD/MM/YYYY (common in non-US)
            else {
                day = p0;
                month = p1 - 1;
            }
        }
        if (year && month !== undefined && day) {
            const d = new Date(year, month, day);
            if (!isNaN(d.getTime()))
                return d;
        }
    }
    return new Date(); // Fallback to today if parsing fails
};
