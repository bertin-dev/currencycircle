/**
 * Represents a standard API response.
 * @template T
 * @typedef {Object} ApiResponse
 * @property {boolean} success - Indicates whether the request was successful.
 * @property {string} message - Descriptive message about the request's outcome.
 * @property {T} [data] - Optional additional data.
 */
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: T;
}
