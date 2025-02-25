import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import CustomTextComponent from './CustomTextComponent';
import { responsiveSize } from "../utils/responsiveSize";
import colors from "../styles/colors";

interface HeaderProps {
    title?: string;
    onMenuPress?: () => void;
}

const HeaderWithMenuButtonComponent: React.FC<HeaderProps> = ({ title, onMenuPress }) => {
    return (
        <View style={styles.containerHeader}>
            <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
                <Image source={require('../../assets/images/menu.png')} style={styles.menuIcon} />
            </TouchableOpacity>
            <CustomTextComponent style={styles.title}>{title}</CustomTextComponent>
            <View style={styles.placeholder} />
        </View>
    );
};

const styles = StyleSheet.create({
    containerHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.cardBackground,
        paddingVertical: responsiveSize(2),
        paddingHorizontal: responsiveSize(6),
        borderBottomLeftRadius: responsiveSize(6),
        borderBottomRightRadius: responsiveSize(6),
        //marginHorizontal: responsiveSize(2),
        paddingTop: responsiveSize(10),
        height: responsiveSize(25)
    },
    menuButton: {
        padding: responsiveSize(2),
        borderRadius: responsiveSize(2),
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    menuIcon: {
        width: responsiveSize(5),
        height: responsiveSize(5),
    },
    title: {
        color: colors.white,
        fontSize: responsiveSize(6),
        fontWeight: "semibold",
        textAlign: 'center',
        flex: 1,
        fontFamily: 'Montserrat',
    },
    placeholder: {
        width: responsiveSize(6),
        height: responsiveSize(6),
    },
});

export default HeaderWithMenuButtonComponent;
