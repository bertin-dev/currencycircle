/**
 * Represents a user's information in the system.
 * @interface User
 * @property {string} [fullName] - The user's full name.
 * @property {string} [email] - The user's email address.
 * @property {string} [username] - The user's username.
 * @property {string} [country] - The user's country.
 * @property {string} [phoneNumber] - The user's phone number.
 * @property {string} [password] - The user's password.
 * @property {string} [dateOfBirth] - The user's date of birth in ISO format.
 * @property {string} [profession] - The user's occupation.
 * @property {string} [address1] - The user's address 1.
 * @property {string} [address2] - The user's address 2.
 * @property {string} [city] - The user's city.
 * @property {string} [postalCode] - The user's postal code.
 * @property {string} [token] - The user's authentication token.
 * @property {any} [avatar] - The user's profile picture.
 */

export interface User {
    /**
     * The user's Gender.
     * @type {string | undefined}
     */
    gender?: string;

    /**
     * The user's full name.
     * @type {string | undefined}
     */
    fullName?: string;

    /**
     * The user's email address.
     * @type {string | undefined}
     */
    email?: string;

    /**
     * The user's username.
     * @type {string | undefined}
     */
    username?: string;

    /**
     * The user's country.
     * @type {string | undefined}
     */
    country?: string;

    /**
     * The user's phone number.
     * @type {string | undefined}
     */
    phoneNumber?: string;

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
    dateOfBirth?: string;

    /**
     * The user's profession.
     * @type {string | undefined}
     */
    profession?: string;

    /**
     * The user's address 1.
     * @type {string | undefined}
     */
    address1?: string;

    /**
     * The user's address 2.
     * @type {string | undefined}
     */
    address2?: string;

    /**
     * The user's city.
     * @type {string | undefined}
     */
    city?: string;

    /**
     * The user's postal code.
     * @type {string | undefined}
     */
    postalCode?: string;

    /**
     * Authentication token associated with the user's session.
     * @type {string | undefined}
     */
    token?: string;

    /**
     * The user's profile picture or avatar.
     * This can be a URL, file path, or any custom structure based on application requirements.
     * @type {any | undefined}
     */
    avatar?: any;
}
