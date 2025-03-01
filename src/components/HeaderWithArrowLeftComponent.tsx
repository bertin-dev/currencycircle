import React from 'react';
import {View, TouchableOpacity, Image, StyleSheet} from 'react-native';
import CustomTextComponent from './CustomTextComponent';
import colors from "../styles/colors";
import { SafeAreaView } from "react-native-safe-area-context";
/**
 * Header with back button
 *
 * @component
 *
 * @param {title} - Title (as a string).
 *
 * @example
 * // Usage in a parent component
 */

const HeaderWithArrowLeftComponent: React.FC<{
    navigation: any;
    title: string;
    style?: object;
}> = ({ navigation, title, style }) => {
    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
            <View style={[styles.header, style]}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image
                        style={styles.arrowLeft}
                        source={require('../../assets/images/arrow-left.png')}
                    />
                </TouchableOpacity>
                <CustomTextComponent style={styles.headerTitle}>{title}</CustomTextComponent>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: colors.white,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        height: 60,
        paddingRight: 30,
    },
    arrowLeft: {
        width: 24,
        height: 24,
        marginRight: 16,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.black,
    },
});

export default HeaderWithArrowLeftComponent;
