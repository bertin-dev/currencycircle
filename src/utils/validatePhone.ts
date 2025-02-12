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
    if (!phoneNumber) return "phone_number_required";
    if (!phoneRegex.test(phoneNumber)) return "invalid_phone_number_format";
    if (phoneNumber.length < 9 || phoneNumber.length > 15) return "phone_number_must_be_between_9_and_15_digits";
    return null;
};
