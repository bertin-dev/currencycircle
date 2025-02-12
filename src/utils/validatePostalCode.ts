export const validatePostalCode = (name: string): string | null => {
    if (!name) return "postal_code_required";
    if (name.length < 2) return "postal_code_required_two_charateres";
    return null;
};
