import React from 'react';
import { BaseToast } from 'react-native-toast-message';
import { StyleSheet, Image } from 'react-native';
import { ToastConfig } from 'react-native-toast-message';
import colors from "../styles/colors";

/**
 * Custom configuration for toast notifications, defining the appearance and content for different types of toasts.
 * This configuration is used with the `react-native-toast-message` library to render custom toasts with specific styles and content.
 *
 * The `customToastConfig` includes two types of toasts:
 * - `success_with_icon`: A success toast with a success message and custom icon (icon rendering is currently commented out).
 * - `error_with_icon`: An error toast with an error message and custom icon (icon rendering is currently commented out).
 *
 * Each toast type is rendered using the `BaseToast` component and custom styles.
 *
 * @type {ToastConfig}
 * @example
 * // Usage in a component
 * Toast.show({
 *   type: 'success_with_icon',
 *   text1: 'Success!',
 *   text2: 'Your operation was successful.',
 * });
 */
const customToastConfig : ToastConfig = {
    /**
     * Success toast with icon, styled with success-specific styles.
     *
     * @param {Object} params - The properties for the success toast.
     * @param {string} params.text1 - The main text of the toast.
     * @param {string} params.text2 - The optional secondary text of the toast.
     * @param {Object} rest - Any other props passed to the `BaseToast` component.
     *
     * @returns {JSX.Element} A styled success toast.
     */
    success_with_icon: ({ text1, text2, ...rest }) => (
        <BaseToast
            {...rest}
            style={[styles.toastBase, styles.successToast]}
            contentContainerStyle={styles.contentContainer}
            text1Style={styles.text}
            text2Style={styles.text}
            /*renderLeadingIcon={() => (
                <Image source={require('../../assets/vectors/x.png')} style={{ width: 20, height: 20 }} />
            )}*/
            text1={text1 || ''}
            text2={text2 || ''}
        />
    ),
    /**
     * Error toast with icon, styled with error-specific styles.
     *
     * @param {Object} params - The properties for the error toast.
     * @param {string} params.text1 - The main text of the toast.
     * @param {string} params.text2 - The optional secondary text of the toast.
     * @param {Object} rest - Any other props passed to the `BaseToast` component.
     *
     * @returns {JSX.Element} A styled error toast.
     */
    error_with_icon: ({ text1, text2, ...rest }) => (
        <BaseToast
            {...rest}
            style={[styles.toastBase, styles.errorToast]}
            contentContainerStyle={styles.contentContainer}
            text1Style={styles.text}
            text2Style={styles.text}
            text1={text1 || ''}
            text2={text2 || ''}
        />
    ),
};

const styles = StyleSheet.create({
    toastBase: {
        borderLeftWidth: 0, // On retire la bordure colorée par défaut
        borderRadius: 8,
        elevation: 3,
    },
    successToast: {
        backgroundColor: colors.green,
    },
    errorToast: {
        backgroundColor: colors.red,
    },
    contentContainer: {
        paddingHorizontal: 15,
    },
    text: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
export default customToastConfig;
