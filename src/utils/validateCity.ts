export const validateCity = (name: string): string | null => {
    if (!name) return "city_required";
    if (name.length < 2) return "city_must_least_2_characters_long";
    return null;
};
