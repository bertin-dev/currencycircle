export const validateFullName = (name: string): string | null => {
    if (!name) return "full_name_required";
    if (name.length < 2) return "full_name_must_least_2_characters_long";
    return null;
};
