import React from 'react';
import {
    View,
    TextInput,
    StyleSheet,
    Image,
} from 'react-native';
import {SearchBarProps} from "../models/searchBarProps";
import {width} from "../utils/dimensions";
import colors from "../styles/colors";

const SearchBarComponent: React.FC<SearchBarProps> = ({
                                                 placeholder = "Search...",
                                                 value,
                                                 onChangeText,
                                             }) => {
    return (
        <View style={styles.searchBar}>
            <TextInput
                style={styles.searchInput}
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                placeholderTextColor="#999"
            />
            <Image
                source={require('../../assets/images/search_icon.png')}
                style={styles.searchIcon}
                testID="search-icon"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    searchBar: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 13,
        fontWeight: '400',
        fontFamily: 'Inter',
        color: '#333',
        paddingLeft: 35,
        height: 40,
        borderColor: colors.gray1,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        marginVertical: 10,
        width: width * 0.9,
        alignSelf: 'center',
        position: 'relative', // Pour gérer l'icône à l'intérieur
    },
    searchIcon: {
        width: 18,
        height: 18,
        tintColor: '#999',
        position: 'absolute',
        left: 10,
        top: '50%',
        transform: [{ translateY: -10 }],
    }
});

export default SearchBarComponent;
