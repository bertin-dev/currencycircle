import React from 'react';
import {TouchableOpacity, Text, StyleSheet, ActivityIndicator, TextProps} from 'react-native';
import colors from "../styles/colors";
import {height, width} from "../utils/dimensions";


/**
 * A custom button component that displays a title or a loading indicator while the button is in a loading state.
 * It accepts a callback function to be executed on button press, a title to display, and various styling options.
 * The button can be disabled, and it shows an ActivityIndicator while loading.
 *
 * @component
 * @param {Object} props - The properties for the CustomButtonComponent.
 * @param {Function} props.onPress - The callback function to execute when the button is pressed.
 * @param {string} props.title - The title text to display on the button.
 * @param {Object} [props.style] - Custom styles to apply to the button container.
 * @param {Object} [props.styleText] - Custom styles to apply to the text inside the button.
 * @param {boolean} [props.disabled=false] - Whether the button should be disabled (defaults to `false`).
 * @param {boolean} [props.isLoading=false] - Whether the button should display a loading indicator (defaults to `false`).
 *
 * @returns {JSX.Element} A button that shows either a title or a loading indicator.
 *
 * @example
 * <CustomButtonComponent
 *   onPress={handlePress}
 *   title="Submit"
 *   style={buttonStyle}
 *   styleText={textStyle}
 *   disabled={isDisabled}
 *   isLoading={isLoading}
 * />
 */
export interface ButtonProps extends TextProps {
    onPress: () => void;
    title: string;
    style?: any;
    styleText?: any;
    disabled?: boolean;
    isLoading?: boolean;
}
const CustomButtonComponent: React.FC<ButtonProps> = ({ onPress, title, style, styleText, disabled = false, isLoading = false }) => {
    return (
        <TouchableOpacity style={[styles.button, style]} onPress={onPress} disabled={disabled}>
            {isLoading ? <ActivityIndicator color={colors.white} /> : <Text style={[styles.buttonText, styleText]}>{title}</Text>}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        width: "100%",
        paddingVertical: height * 0.02,
        borderRadius: 15,
        alignItems: 'center',
        marginVertical: 10,
    },
    buttonText: {
        color: colors.white,
        fontSize: width * 0.05,
        fontWeight: 'bold',
        fontFamily: 'Montserrat',
    },
});

export default CustomButtonComponent;
