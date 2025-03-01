import React from "react";
import {Image, StyleSheet, View} from "react-native";
import {height, width} from "../utils/dimensions";


const LogoComponent: React.FC = () => {
    return (
        <View style={styles.logoContainer}>
            <Image style={styles.icon} source={require('../../assets/images/logo-horizontal.png')} />
        </View>
    );
};

const styles = StyleSheet.create({
    logoContainer: {
        flex: 1, // 50% de l'écran
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingVertical: height * 0.08,
    },
    icon: {
        width: width * 0.7,
        height: height * 0.15,
        resizeMode: "contain",
    },
});

export default LogoComponent;
