export const validateFullName = (name: string): string | null => {
    if (!name) return "Full name is required.";
    if (name.length < 2) return "Full name must be at least 2 characters long.";
    return null;
};
