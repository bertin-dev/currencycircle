export const validatePostalCode = (name: string): string | null => {
    if (!name) return "Postal Code is required.";
    if (name.length < 2) return "Postal Code must be at least 2 characters long.";
    return null;
};
