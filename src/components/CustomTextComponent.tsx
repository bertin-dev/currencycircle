import React from 'react';
import {Text, TextProps} from 'react-native';

/**
 * A custom text component that renders text with a default font family (Montserrat) and allows for custom styles and additional props.
 * This component wraps the `Text` component from React Native and applies default styling while allowing you to pass in custom styles.
 *
 * @component
 * @param {Object} props - The properties for the CustomTextComponent.
 * @param {React.ReactNode} props.children - The content to be displayed inside the text component.
 * @param {Object} [props.style] - Custom styles to apply to the text.
 * @param {Object} [props] - Additional props to be passed to the `Text` component.
 *
 * @returns {JSX.Element} A `Text` component styled with the Montserrat font and any additional custom styles or props.
 *
 * @example
 * <CustomTextComponent style={textStyle}>Hello, World!</CustomTextComponent>
 */

interface CustomTextProps extends TextProps {
    style?: any;
}
const CustomTextComponent: React.FC<CustomTextProps> = ({ style, children, ...props }) => {
    return (
        <Text style={[{ fontFamily: 'Montserrat' }, style]} {...props}>
            {children}
        </Text>
    );
};

export default CustomTextComponent;
