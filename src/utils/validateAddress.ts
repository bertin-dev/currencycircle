export const validateAddress = (name: string): string | null => {
    if (!name) return "address_required";
    if (name.length < 2) return "address_must_least_2_characters_long";
    return null;
};
