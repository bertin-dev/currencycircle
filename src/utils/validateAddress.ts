export const validateAddress = (name: string): string | null => {
    if (!name) return "Address is required.";
    if (name.length < 2) return "Address must be at least 2 characters long.";
    return null;
};
