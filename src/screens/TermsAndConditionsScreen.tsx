import React from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import {useAuthContext} from "../store/AuthContext";
import {SafeAreaView} from "react-native-safe-area-context";
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../hooks/useCustomFonts";
import {MaterialCommunityIcons} from "@expo/vector-icons";
import {useNavigation} from "@react-navigation/native";
import colors from "../styles/colors";

const TermsAndConditionsScreen: React.FC = () => {
    const { terms, isLoading } = useAuthContext();
    const navigation = useNavigation();
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    if (!fontsLoaded) {
        return null;
    }

    const headerTitle =
        terms && terms.length > 0 ? terms[0].title : t('title_terms_conditions');

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color={colors.white} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{headerTitle}</Text>
            </View>
            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <ShimmerPlaceholder style={styles.shimmer}/>
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.container}>
                    {terms && terms.length > 0 ? (
                        terms.map((term) => (
                            <View key={term._id} style={styles.card}>
                                <Text style={styles.content}>{term.content}</Text>
                                <View style={styles.footer}>
                                    <Text style={styles.footerText}>{t('version')}: {term.version}</Text>
                                    <Text style={styles.footerText}>
                                        {t('updated')}: {new Date(term.updated_at).toLocaleDateString()}
                                    </Text>
                                </View>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.noDataText}>{t('no_terms_available')}</Text>
                    )}
                </ScrollView>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f2f2f2',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.cardBackground,
        padding: 20,
        elevation: 3,
        shadowColor: colors.black,
        shadowOpacity: 0.2,
        shadowRadius: 2,
    },
    backButton: {
        marginRight: 10,
    },
    headerTitle: {
        color: colors.white,
        fontSize: 20,
        fontWeight: 'bold',
        fontFamily: 'Montserrat',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    shimmer: {
        width: '90%',
        height: 150,
        borderRadius: 8,
    },
    container: {
        padding: 10,
        paddingBottom: 40,
    },
    card: {
        backgroundColor: colors.white,
        borderRadius: 10,
        padding: 10,
        marginBottom: 20,
        elevation: 3,
        shadowColor: colors.black,
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 2,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    content: {
        fontSize: 16,
        lineHeight: 24,
        color: '#555',
        marginBottom: 15,
        fontFamily: 'Montserrat',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 10,
    },
    footerText: {
        fontSize: 12,
        color: '#999',
        fontFamily: 'Montserrat',
    },
    noDataText: {
        fontSize: 16,
        textAlign: 'center',
        color: '#666',
        marginTop: 20,
    },
});


export default TermsAndConditionsScreen;
