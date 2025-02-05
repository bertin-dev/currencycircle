export const validateCity = (name: string): string | null => {
    if (!name) return "City is required.";
    if (name.length < 2) return "City must be at least 2 characters long.";
    return null;
};
