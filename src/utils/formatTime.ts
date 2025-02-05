/**
 * Formats a given time in seconds into a "mm:ss" format.
 *
 * @param {number} seconds - The time in seconds to format.
 * @returns {string} - The formatted time string.
 *
 * @example
 * formatTime(125); // "02:05"
 */
export const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};
