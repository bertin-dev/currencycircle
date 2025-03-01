import React from "react";
import {View, Text, ImageBackground, Image, TouchableOpacity, StyleSheet} from "react-native";
import {useNavigation} from "@react-navigation/native";
import {useCustomFonts} from "../hooks/useCustomFonts";
import colors from "../styles/colors";
import {height, width} from "../utils/dimensions";
import HeaderWithBackButtonComponent from "./HeaderWithBackButtonComponent";

interface VerificationProps {
    title?: string;
    description?: string[];
    buttonText?: string;
    onPressButton?: () => void;
    illustration?: any;
}

const VerificationComponent: React.FC<VerificationProps> = ({
                                                                title,
                                                                description = [],
                                                                buttonText,
                                                                onPressButton,
                                                                illustration
                                                            }) => {
    const navigation = useNavigation();
    const fontsLoaded = useCustomFonts();
    if (!fontsLoaded) {
        return null;
    }
    return (
        <ImageBackground source={require("../../assets/images/bg.png")}
                         style={[styles.background, { width, height }]}
                         resizeMode="cover">
            <ImageBackground source={require("../../assets/images/bg-signin-forgot-newpassword.png")}
                             style={[styles.background, { width, height }]}
                             resizeMode="cover">

                {/* Bouton de retour */}
                <HeaderWithBackButtonComponent
                    navigation={navigation}
                />

                {/* Conteneur principal */}
                <View style={styles.container}>
                    {/* Contenu principal */}
                    <View style={styles.content}>
                        <Image source={illustration} style={styles.image} resizeMode="contain"/>

                        <Text style={styles.title}>{title}</Text>
                        {description.map((text, index) => (
                            <Text key={index} style={styles.description}>{text}</Text>
                        ))}
                    </View>
                    {/* Pied de page contenant le bouton */}
                    <View style={styles.footer}>
                        <TouchableOpacity style={styles.button} onPress={onPressButton}>
                            <Text style={styles.buttonText}>{buttonText}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ImageBackground>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        width: "100%",
        height: "100%",
    },
    overlayBackground: {
        flex: 1,
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    backButton: {
        position: "absolute",
        top: height * 0.06,
        left: 25,
        backgroundColor: "rgba(255,255,255,0.2)",
        padding: 10,
        borderRadius: 20,
    },
    container: {
        flex: 1,
        justifyContent: "space-between", // Sépare le contenu du footer
        alignItems: "center",
        paddingHorizontal: 20,
        paddingBottom: 30, // Espacement pour éviter le notch sur iPhone
    },
    content: {
        alignItems: "center",
        marginTop: height * 0.2, // Ajuste pour centrer correctement
    },
    image: {
        width: width * 0.7,
        height: height * 0.3,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: colors.white,
        marginTop: 20,
        fontFamily: 'Montserrat',
    },
    description: {
        fontSize: 16,
        color: colors.white,
        textAlign: "center",
        marginVertical: 5,
        fontFamily: 'Montserrat',
        fontWeight: "medium"
    },
    footer: {
        width: "100%",
        alignItems: "center",
        position: "absolute",
        bottom: 20, // Fixe le bouton en bas
    },
    button: {
        backgroundColor: colors.primary,
        width: width * 0.8,
        padding: 12,
        borderRadius: 15,
        alignItems: "center",
    },
    buttonText: {
        color: colors.white,
        fontSize: 20,
        fontWeight: "bold",
        fontFamily: 'Montserrat'
    },
});

export default VerificationComponent;
