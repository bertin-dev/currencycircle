import { Alert } from 'react-native';

/**
 * Displays an error alert with a custom title, message, and optional buttons.
 * The alert will show the provided title and message, and allow the user to dismiss the alert with the provided buttons.
 *
 * @param {AlertOptions} options - The options for configuring the alert.
 * @param {string} options.title - The title to display in the alert.
 * @param {string} options.message - The message to display in the alert.
 * @param {Array<{ text: string, onPress: () => void }>} [options.buttons] - An array of button objects to display in the alert. Each object should have a `text` property (button label) and an optional `onPress` callback. If no buttons are provided, a default "OK" button will be shown.
 *
 * @example
 * // Display an error alert with a custom title, message, and buttons
 * showErrorAlert({
 *   title: 'Error',
 *   message: 'Something went wrong!',
 *   buttons: [
 *     { text: 'Cancel', onPress: () => console.log('Cancel Pressed') },
 *     { text: 'Retry', onPress: () => console.log('Retry Pressed') }
 *   ]
 * });
 *
 * @example
 * // Display a simple error alert with a default "OK" button
 * showErrorAlert({
 *   title: 'Error',
 *   message: 'An unexpected error occurred.'
 * });
 */
export interface AlertOptions {
    title: string;
    message: string;
    buttons?: Array<{ text: string; onPress: () => void }>;
}
export const showErrorAlert = ({ title, message, buttons }: AlertOptions) => {
    Alert.alert(
        title,
        message,
        buttons || [{ text: "OK", onPress: () => console.log("OK Pressed") }]
    );
};
