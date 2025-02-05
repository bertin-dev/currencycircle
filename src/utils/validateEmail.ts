/**
 * Validates an email address to ensure it's not empty and follows the correct format.
 *
 * @param {string} email - The email address to validate.
 * @returns {string | null} - Returns `null` if the email is valid, otherwise returns an error code.
 *
 * @example
 * validateEmail("user@example.com"); // null
 * validateEmail("invalid-email"); // "email_format_is_invalid"
 */
export const validateEmail = (email: string): string | null => {
    if (!email || email.trim() === "") {
        return "email_cannot_be_empty";
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Format email simple
    if (!regex.test(email)) {
        return "email_format_is_invalid";
    }
    return null;
};
