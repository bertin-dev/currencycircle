import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import colors from "../styles/colors";

interface DividerWithTextProps {
    title: string;
}
const DividerWithTextComponent: React.FC<DividerWithTextProps> = ({ title }) => {
    return (
        <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.orText}>{title}</Text>
            <View style={styles.divider} />
        </View>
    );
};

const styles = StyleSheet.create({
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 15,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: colors.white,
    },
    orText: {
        marginHorizontal: 10,
        color: colors.white,
        fontSize: 12,
        fontFamily: 'Montserrat',
        fontWeight: "regular"
    },
});

export default DividerWithTextComponent;
