import React from 'react';
import {View, TouchableOpacity, StyleSheet} from 'react-native';
import CustomTextComponent from './CustomTextComponent';
import colors from "../styles/colors";
import {height} from "../utils/dimensions";
import {Ionicons} from "@expo/vector-icons";

interface HeaderProps {
    navigation: any;
    title?: string;
    subtitle?: string;
}

const HeaderWithBackButtonComponent: React.FC<HeaderProps> = ({ navigation, title, subtitle }) => {
    return (
        <>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={24} color={colors.white} />
            </TouchableOpacity>
            {(title != null && subtitle != null) && (
                <View style={styles.titleContainer}>
                    {/*<Text style={styles.title1}>{t('verification_code')}</Text>
                <Text style={styles.subtitle}>{t('verify_your_mobile_number')}</Text>*/}
                    <CustomTextComponent style={styles.title1}>{title}</CustomTextComponent>
                    <CustomTextComponent style={styles.subtitle}>{subtitle}</CustomTextComponent>
                </View>
            )}
        </>
    );
};

const styles = StyleSheet.create({
    backButton: {
        position: "absolute",
        top: height * 0.06,
        left: 25,
        backgroundColor: "rgba(255,255,255,0.2)",
        padding: 10,
        borderRadius: 20,
    },
    titleContainer : {
        top: height * 0.12,
        alignItems: 'center',
    },
    title1 : {
        fontSize: 26,
        fontWeight: 'bold',
        fontFamily: 'Montserrat',
        color: colors.white
    },
    subtitle : {
        fontSize: 16,
        fontWeight: 'medium',
        fontFamily: 'Montserrat',
        color: colors.white
    }
});

export default HeaderWithBackButtonComponent;
