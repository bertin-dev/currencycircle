import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../styles/colors";

interface CustomDropdownProps {
    selectedValue: string;
    onPress: () => void;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({ selectedValue, onPress }) => {

    return (
        <TouchableOpacity style={styles.dropdownContainer} onPress={onPress}>
            <Text style={styles.text}>{selectedValue}</Text>
            <Ionicons name="caret-down" size={20} color={colors.white} style={styles.icon} />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    dropdownContainer: {
        flexDirection: "row",
        alignItems: "center",
        width: '35%',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 5,
    },
    text: {
        flex: 1,
        color: colors.white,
        fontSize: 20,
        fontWeight: 'semibold',
        fontFamily: 'Montserrat'
    },
    icon: {
        marginLeft: 5,
    },
});

export default CustomDropdown;
