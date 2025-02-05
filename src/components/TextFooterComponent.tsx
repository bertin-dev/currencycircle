import {Text, TouchableOpacity, View, StyleSheet} from "react-native";
import React from "react";
import colors from "../styles/colors";

interface TextFooterProps {
    title: string;
    titleWithLink: string;
    onPressButton?: () => void;
}

const TextFooterComponent: React.FC<TextFooterProps> = ({ title, titleWithLink, onPressButton }) => {
    return (
        <View style={styles.signInContainer}>
            <Text style={styles.signInText}>{title}</Text>
            <TouchableOpacity onPress={onPressButton}>
                <Text style={styles.signInLink}>{titleWithLink}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    signInContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 15,
    },
    signInText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: 'regular',
        fontFamily: 'Montserrat'
    },
    signInLink: {
        color: colors.primary,
        fontSize: 16,
        fontFamily: 'Montserrat',
        fontWeight: 'semibold',
        marginLeft: 5,
    },
});

export default TextFooterComponent;
