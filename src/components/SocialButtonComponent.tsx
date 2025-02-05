import React from "react";
import { TouchableOpacity, Text, Image, StyleSheet } from "react-native";
import colors from "../styles/colors";
import {useCustomFonts} from "../hooks/useCustomFonts";

interface SocialButtonProps {
    icon: any;
    text: string;
    styleWidth?: any;
    onPress: () => void;
}

const SocialButtonComponent: React.FC<SocialButtonProps> = ({ icon, text, styleWidth, onPress }) => {
    const fontsLoaded = useCustomFonts();
    if (!fontsLoaded) {
        return null;
    }
    return (
        <TouchableOpacity style={styles.socialButton} onPress={onPress}>
            <Image style={[styles.socialIcon, styleWidth]} source={icon} />
            <Text style={styles.socialButtonText}>{text}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    socialButton: {
        flex: 1,
        padding: 10,
        marginHorizontal: 5,
        borderRadius: 8,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        backgroundColor: colors.white,
    },
    socialButtonText: {
        color: colors.black,
        fontSize: 14,
        marginLeft: 8,
        fontWeight: "regular"
    },
    socialIcon: {
        marginRight: 4,
        width: 24,
        height: 24
    },
});

export default SocialButtonComponent;
