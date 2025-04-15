/**
 * Represents a user's information in the system.
 * @interface User
 * @property {string} [name] - The user's full name.
 * @property {string} [email] - The user's email address.
 * @property {string} [userName] - The user's username.
 * @property {string} [country] - The user's country.
 * @property {string} [countryCode] - The user's countryCode.
 * @property {string} [phoneNumber] - The user's phone number.
 * @property {string} [password] - The user's password.
 * @property {string} [dob] - The user's date of birth in ISO format.
 * @property {string} [profession] - The user's occupation.
 * @property {string} [addressLine1] - The user's addressLine 1.
 * @property {string} [addressLine2] - The user's addressLine 2.
 * @property {string} [city] - The user's city.
 * @property {string} [code] - The user's postal code.
 * @property {string} [tcs] - The user's tcs.
 * @property {string} [token] - The user's authentication token.
 * @property {any} [avatar] - The user's profile picture.
 */

export interface User {
    /**
     * The user's Gender.
     * @type {string | undefined}
     */
    title?: string;

    /**
     * The user's full name.
     * @type {string | undefined}
     */
    name?: string;

    /**
     * The user's email address.
     * @type {string | undefined}
     */
    email?: string;

    /**
     * The user's username.
     * @type {string | undefined}
     */
    userName?: string;

    /**
     * The user's country.
     * @type {string | undefined}
     */
    country?: string;

    /**
     * The user's country.
     * @type {string | undefined}
     */
    countryCode?: string;

    /**
     * The user's phone number.
     * @type {string | undefined}
     */
    phoneNumber?: string;

    /**
     * The user's currency.
     * @type {string | undefined}
     */
    currency?: string;

    /**
     * The user's password (used for account creation or authentication).
     * @type {string | undefined}
     */
    password?: string;

    /**
     * The user's confirm password (used for account creation or authentication).
     * @type {string | undefined}
     */
    confirmPassword?: string;

    /**
     * The user's date of birth in ISO 8601 format (e.g., "YYYY-MM-DD").
     * @type {string | undefined}
     */
    dob?: string;

    /**
     * The user's profession.
     * @type {string | undefined}
     */
    profession?: string;

    /**
     * The user's addressLine 1.
     * @type {string | undefined}
     */
    addressLine1?: string;

    /**
     * The user's addressLine 2.
     * @type {string | undefined}
     */
    addressLine2?: string;

    /**
     * The user's city.
     * @type {string | undefined}
     */
    city?: string;

    /**
     * The user's postal code.
     * @type {string | undefined}
     */
    code?: string;


    /**
     * The user's joinedAt.
     * @type {string | undefined}
     */
    joinedAt?: string;

    /**
     * The user's postal code.
     * @type {string | undefined}
     */
    tcs?: boolean;


    /**
     * The user's verified.
     * @type {string | undefined}
     */
    verified?: boolean;

    /**
     * The user's createdAt.
     * @type {string | undefined}
     */
    createdAt?: string;

    /**
     * The user's updatedAt.
     * @type {string | undefined}
     */
    updatedAt?: string;

    /**
     * Authentication token associated with the user's session.
     * @type {string | undefined}
     */
    accessToken?: string;

    /**
     * Authentication refresh token associated with the user's session.
     * @type {string | undefined}
     */
    refreshToken?: string;

    /**
     * The user's profile picture or avatar.
     * This can be a URL, file path, or any custom structure based on application requirements.
     * @type {any | undefined}
     */
    avatar?: any;

    /**
     * Number of completed trades.
     * @type {string | undefined}
     */
    completedTrades?: string;

    /**
     * Number of cancelled trades.
     * @type {string | undefined}
     */
    cancelledTrades?: string;

    /**
     * The average completion time for trades.
     * @type {string | undefined}
     */
    averageCompletionTime?: string;

    /**
     * Number of offers made by the user.
     * @type {string | undefined}
     */
    numOfOffers?: string;

    /**
     * The user's favorite currencies.
     * @type {string[] | undefined}
     */
    favCurrencies?: string[];

    rating?: number;
}
