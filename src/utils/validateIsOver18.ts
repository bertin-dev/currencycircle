/**
 * Checks if a user is over 18 years old based on their birth date.
 *
 * @param {string} date - The birth date in a string format (e.g., "YYYY-MM-DD").
 * @returns {boolean} - Returns `true` if the user is 18 or older, otherwise `false`.
 *
 * @example
 * isOver18("2005-05-15"); // false
 * isOver18("2000-01-01"); // true
 */
export const isOver18 = (date: string) => {
    const birthDate = new Date(date);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        return age - 1;
    }
    return age >= 18;
};
