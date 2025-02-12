export const validateProfession = (name: string): string | null => {
    if (!name) return "profession_required";
    if (name.length < 2) return "profession_required_two_charateres";
    return null;
};
