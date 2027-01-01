/**
 * Shared utilities for Qatta feature
 */

/**
 * Distributes an amount equally among a number of participants.
 * Handles remainder cents by adding them to the first participant.
 * 
 * @param amount - Total amount to distribute
 * @param count - Number of participants
 * @returns Array of amounts for each participant
 * 
 * @example
 * distribute(100, 3) // [33.34, 33.33, 33.33]
 * distribute(10, 4)  // [2.50, 2.50, 2.50, 2.50]
 */
export const distribute = (amount: number, count: number): number[] => {
    if (count <= 0) return [];
    if (count === 1) return [amount];

    const totalCents = Math.round(amount * 100);
    const baseCents = Math.floor(totalCents / count);
    const remainder = totalCents % count;
    const result = Array(count).fill(baseCents);

    // Distribute remainder cents one-by-one across participants
    for (let i = 0; i < remainder; i++) {
        result[i] += 1;
    }

    return result.map((cents: number) => cents / 100);
};

/**
 * Creates a split amounts record from an array of mobiles and distributed amounts.
 * 
 * @param mobiles - Array of mobile numbers
 * @param amounts - Array of amounts (same length as mobiles)
 * @returns Record mapping mobile to amount string
 */
export const createSplitRecord = (
    mobiles: string[],
    amounts: number[]
): Record<string, string> => {
    const record: Record<string, string> = {};
    mobiles.forEach((mobile, index) => {
        record[mobile] = (amounts[index] || 0).toFixed(2);
    });
    return record;
};
