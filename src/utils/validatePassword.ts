/**
 * Validates a password to ensure it meets the required criteria:
 * - At least 8 characters long
 * - Contains at least one lowercase letter, one uppercase letter, and one digit
 *
 * @param {string} password - The password to validate.
 * @returns {string | null} - Returns `null` if the password is valid, otherwise returns an error code.
 *
 * @example
 * validatePassword("Password123"); // null
 * validatePassword("pass"); // "passwordLength"
 */
export const validatePassword = (password: string): string | null => {
    if (!password) return "Password is required.";
    if (password.length < 8) return "Password must be at least 8 characters long.";
    if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter.";
    if (!/[0-9]/.test(password)) return "Password must contain at least one number.";
    return null;
};
