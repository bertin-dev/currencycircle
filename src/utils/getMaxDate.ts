// Calculer la date maximale pour les utilisateurs de plus de 18 ans
/**
 * Gets the maximum date for age verification (18 years ago from today).
 *
 * @returns {Date} - The date that is 18 years before the current date.
 *
 * @example
 * getMaxDate(); // Returns a Date object 18 years before today's date
 */
export const getMaxDate = () => {
    const today = new Date();
    return new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
};
