import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';
import colors from "../../styles/colors";
import {responsiveSize} from "../../utils/responsiveSize";
import HeaderWithMenuButtonComponent from "../../components/HeaderWithMenuButtonComponent";
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../../hooks/useCustomFonts";


const offersData = [
    { id: '1', date: '06/04/2023', from: 'USD 1200', to: 'XAF 792,000', rate: '1 USD = 660 XAF', matches: 3 },
    { id: '2', date: '02/04/2023', from: 'USD 1,000', to: 'XAF 649,000', rate: '1 USD = 649 XAF', matches: 0 },
    { id: '3', date: '06/04/2023', from: 'GBP 500', to: 'XAF 365,000', rate: '1 GBP = 730 XAF', matches: 7 },
];

const OffersScreen = () => {
    const [selectedTab, setSelectedTab] = useState('My Offers');
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();

    if (!fontsLoaded) {
        return null;
    }
    return (
        <View style={{flex: 1, backgroundColor: colors.background,}}>
            {/* Header */}
            <HeaderWithMenuButtonComponent
                title={t('my_trades')}
            />
            <View style={styles.containerDetail}>
                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <Image source={require('../../../assets/images/avatar.png')} style={styles.profileImage} />
                    <View style={styles.profileInfo}>
                        <Text style={styles.profileName}>Tiksfon</Text>
                        <Text style={styles.profileLocation}>London, United Kingdom</Text>
                        <Text style={styles.profileStats}>Joined 1 Jan, 2023</Text>
                        <Text style={styles.profileStats}>15 Completed trades</Text>
                    </View>
                    <TouchableOpacity>
                        <Image source={require('../../../assets/images/edit.png')} style={styles.editIcon} />
                    </TouchableOpacity>
                </View>

                {/* Tab Selector */}
                <View style={styles.tabContainer}>
                    {['My Offers', 'Matched Trades', 'In Discussion'].map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tab, selectedTab === tab && styles.activeTab]}
                            onPress={() => setSelectedTab(tab)}>
                            <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>{tab}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Offers List */}
                {selectedTab === 'My Offers' && (
                    <FlatList
                        data={offersData}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <View style={styles.offerItem}>
                                <Text style={styles.offerDate}>{item.date}</Text>
                                <Text style={styles.offerDetails}>{item.from} ➞ {item.to}</Text>
                                <Text style={styles.offerRate}>{item.rate}</Text>
                                <View style={styles.matchContainer}>
                                    <Text style={styles.matchText}>{item.matches}</Text>
                                    <Text style={styles.matchLabel}>Matches</Text>
                                </View>
                            </View>
                        )}
                    />
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    containerDetail: {
        paddingHorizontal: responsiveSize(4),
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: responsiveSize(2),
    },
    menuIcon: {
        width: responsiveSize(6),
        height: responsiveSize(6),
    },
    headerTitle: {
        flex: 1,
        textAlign: 'center',
        fontSize: responsiveSize(5),
        fontWeight: 'bold',
        color: colors.white,
    },
    profileCard: {
        backgroundColor: colors.cardBackground,
        padding: responsiveSize(4),
        borderRadius: responsiveSize(3),
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20
    },
    profileImage: {
        width: responsiveSize(10),
        height: responsiveSize(10),
        borderRadius: responsiveSize(5),
    },
    profileInfo: {
        flex: 1,
        marginLeft: responsiveSize(3),
    },
    profileName: {
        fontSize: responsiveSize(4),
        fontWeight: 'bold',
        color: colors.white,
    },
    profileLocation: {
        color: colors.gray,
    },
    profileStats: {
        color: colors.lightGray,
    },
    editIcon: {
        width: responsiveSize(5),
        height: responsiveSize(5),
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: colors.darkGray,
        borderRadius: responsiveSize(2),
        marginVertical: responsiveSize(2),
        padding: responsiveSize(1),
    },
    tab: {
        flex: 1,
        paddingVertical: responsiveSize(2),
        alignItems: 'center',
        borderRadius: responsiveSize(2),
    },
    activeTab: {
        backgroundColor: colors.primary,
    },
    tabText: {
        color: colors.white,
    },
    activeTabText: {
        fontWeight: 'bold',
    },
    offerItem: {
        backgroundColor: colors.cardBackground,
        padding: responsiveSize(4),
        borderRadius: responsiveSize(3),
        marginBottom: responsiveSize(2),
    },
    offerDate: {
        color: colors.gray,
    },
    offerDetails: {
        fontSize: responsiveSize(4),
        fontWeight: 'bold',
        color: colors.white,
    },
    offerRate: {
        color: colors.lightGray,
    },
    matchContainer: {
        position: 'absolute',
        right: responsiveSize(4),
        top: responsiveSize(4),
        backgroundColor: colors.primary,
        borderRadius: responsiveSize(3),
        padding: responsiveSize(1),
        alignItems: 'center',
    },
    matchText: {
        color: colors.white,
        fontWeight: 'bold',
    },
    matchLabel: {
        color: colors.white,
    },
});

export default OffersScreen;
