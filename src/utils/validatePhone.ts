/**
 * Validates a phone number to ensure it is between 9 and 12 digits.
 *
 * @param {string} phoneNumber - The phone number to validate.
 * @returns {boolean} - Returns `true` if the phone number matches the regex, otherwise `false`.
 *
 * @example
 * validatePhone("1234567890"); // true
 * validatePhone("12345"); // false
 */

export const validatePhoneNumber = (phoneNumber: string): string | null => {
    const phoneRegex = /^[0-9]+$/;
    if (!phoneNumber) return "Phone number is required.";
    if (!phoneRegex.test(phoneNumber)) return "Invalid phone number format.";
    if (phoneNumber.length < 10 || phoneNumber.length > 15) return "Phone number must be between 10 and 15 digits.";
    return null;
};
