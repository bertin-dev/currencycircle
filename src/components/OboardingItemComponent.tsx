import React from "react";
import { StyleSheet, View, Text, useWindowDimensions, Image } from "react-native";
import colors from "../styles/colors";
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../hooks/useCustomFonts";

interface OnboardingItemProps {
    item: {
        image: any;
        title: string;
        description: string;
    };
}

const OnboardingItemComponent: React.FC<OnboardingItemProps> = ({ item }) => {
    const { width } = useWindowDimensions();
    const { t } = useTranslation();
    const fontsLoaded = useCustomFonts();
    if (!fontsLoaded) {
        return null;
    }
    return (
        <View style={[styles.container, { width }]}>
            <Image
                source={item.image}
                style={[styles.image, { width, resizeMode: "contain" }]}
            />

            <View style={{ flex: 0.4,  justifyContent: 'flex-end' }}>
                <Text style={styles.title}>{t(item.title)}</Text>
                <Text style={styles.description}>{t(item.description)}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        paddingHorizontal: 25,
    },
    image: {
        flex: 0.6,
    },
    title: {
        fontWeight: "bold",
        fontSize: 26,
        marginBottom: 10,
        color: colors.white,
        textAlign: "left",
        fontFamily: 'Montserrat',
    },
    description: {
        fontWeight: "medium",
        fontSize: 16,
        color: colors.white,
        textAlign: "left",
        fontFamily: 'Montserrat',
    },
});

export default OnboardingItemComponent;
