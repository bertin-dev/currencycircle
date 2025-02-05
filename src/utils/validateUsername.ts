/**
 * Validates a name to ensure it meets the required criteria:
 * - Not empty or less than 3 characters
 * - Contains only letters (including accented letters), spaces, hyphens, and apostrophes
 *
 * @param {string} name - The name to validate.
 * @returns {string | null} - Returns `null` if the name is valid, otherwise returns an error code.
 *
 * @example
 * validateName("John Doe"); // null
 * validateName("J"); // "three_valid_letters"
 */
export const validateUsername = (name: string): string | null => {
    if (!name || name.trim() === "") {
        return "lastNameRequired";
    }
    if (!name || name.length <= 2) {
        return "three_valid_letters";
    }
    const regex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/; // lettres, accents, espaces, tirets et apostrophes
    if (!regex.test(name)) {
        return "nameMustContainOnlyLetter";
    }
    return null;
};
