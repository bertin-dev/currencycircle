export const validateProfession = (name: string): string | null => {
    if (!name) return "Profession is required.";
    if (name.length < 2) return "Profession must be at least 2 characters long.";
    return null;
};
