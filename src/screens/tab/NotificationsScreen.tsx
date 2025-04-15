import React, {useEffect, useRef, useState} from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity, FlatList, Animated, ScrollView} from 'react-native';
import colors from "../../styles/colors";
import {responsiveSize} from "../../utils/responsiveSize";
import HeaderWithMenuButtonComponent from "../../components/HeaderWithMenuButtonComponent";
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../../hooks/useCustomFonts";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import StarRating from "react-native-star-rating-widget";
import BottomSheet from '@gorhom/bottom-sheet';
import TradeBottomSheetComponent from "../../components/TradeBottomSheetComponent";
import {Pressable} from "react-native-gesture-handler";
import {useAuthContext} from "../../store/AuthContext";
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder';
import LinearGradient from 'expo-linear-gradient';


interface CompletedTrade {
    id: string;
    date: string;
    from: string;
    fromCurrency: string;
    to: string;
    toCurrency: string;
    rate: string;
    matches: number;
    user: string;
    location: string;
    completedTrades: number;
}

const NotificationsScreen = ({navigation}: { navigation: any }) => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const [selectedTab, setSelectedTab] = useState('1');
    const [rating] = useState(5);

    const tabData = [
        { id: '1', title: t('completed') },
        { id: '2', title: t('cancelled') },
    ];

    const completedData: CompletedTrade[] = [
        { id: '1', date: '06/04/2023', from: '1200', fromCurrency: 'USD', to: '792,000', toCurrency: 'XAF', rate: '1 USD = 660 XAF', matches: 3, user: "Tiksfon", location: "London, UK", completedTrades: 3 },
        { id: '2', date: '02/04/2023', from: '1,000', fromCurrency: 'USD', to: '649,000', toCurrency: 'XAF', rate: '1 USD = 649 XAF', matches: 0, user: "Matthew", location: "New York, USA", completedTrades: 6 },
    ];
    const inCancelledData = [
        { id: '1', date: '06/04/2023', from: '1200', fromCurrency: 'USD', to: '792,000', toCurrency: 'XAF', rate: '1 USD = 660 XAF', matches: 3 },
    ];

    const handleRateSwap = (trade: any) => {
        console.log(`-----------${trade}`);
        navigation.navigate('RateSwap');
    };

    const CompletedTradeItem = ({ completedTrade } : {completedTrade: any}) => {
        return (
            <Pressable onPress={() => handleRateSwap(completedTrade)}>
                <View style={styles.cardOffer}>
                    <View style={styles.headerOffer}>
                        <Text style={styles.date}>{completedTrade.date}</Text>
                        <Text style={styles.rate}>{completedTrade.rate}</Text>
                        <Text style={styles.rate}></Text>
                    </View>

                    <View style={styles.bodyOffer}>
                        <View style={[styles.itemCenter, {flexDirection: 'row'}]}>
                            <View style={{paddingRight: 10}}>
                                <Image
                                    source={{ uri: `https://randomuser.me/api/portraits/women/${completedTrade.id}.jpg` }}
                                    style={styles.avatar}/>
                                <Text style={styles.profileName}>Ateking12</Text>
                            </View>
                            <View>
                                <StarRating
                                    rating={rating}
                                    starSize={12}
                                    color={colors.yellowRating}
                                    onChange={() => {}}
                                    starStyle={{ marginHorizontal: 1, paddingBottom: 5 }}/>
                                <View style={[styles.rowItem, styles.paddingBottomInit,]}>
                                    <MaterialIcons name="location-on" size={14} color={colors.primary} />
                                    <Text style={[styles.location, styles.fontsizeTen]}> New York, USA</Text>
                                </View>
                            </View>
                        </View>
                        <View>
                            <View style={[styles.rowItem, styles.paddingBottomInit, { justifyContent: 'flex-end', paddingBottom: 5} ]}>
                                <MaterialIcons name="lock" size={14} color={colors.primary} />
                                <Text style={[styles.location, styles.fontsizeTen]}> 3 Completed trades</Text>
                            </View>
                            <View style={[styles.rowItem, styles.paddingBottomInit ]}>
                                <Image source={require('../../../assets/images/bxs_time.png')} style={[styles.icon, {width: 12, height: 12}]}/>
                                <Text style={[styles.location, styles.fontsizeTen]}> 8 hrs avg completion</Text>
                            </View>
                        </View>
                    </View>

                    <View style={[styles.bodyOffer, styles.exchangeContainer]}>
                        <View style={styles.itemCenter}>
                            <Text style={styles.currency}>{completedTrade.fromCurrency}</Text>
                            <Text style={styles.currencyValue}>{completedTrade.from}</Text>
                        </View>
                        <Image source={require('../../../assets/images/icon-transfer.png')} style={styles.arrow}/>
                        <View style={styles.itemCenter}>
                            <Text style={styles.currency}>{completedTrade.toCurrency}</Text>
                            <Text style={styles.currencyValue}>{completedTrade.to}</Text>
                        </View>
                    </View>


                    <View style={styles.bodyOffer}>
                        <View style={[styles.itemCenter, {flexDirection: 'row'}]}>
                            <View style={{paddingRight: 10}}>
                                <Image
                                    source={{ uri: "https://randomuser.me/api/portraits/women/3.jpg" }}
                                    style={styles.avatar}/>
                                <Text style={styles.profileName}>Ateking12</Text>
                            </View>
                            <View>
                                <StarRating
                                    rating={rating}
                                    starSize={12}
                                    color={colors.yellowRating}
                                    onChange={() => {}}
                                    starStyle={{ marginHorizontal: 1, paddingBottom: 5 }}/>
                                <View style={[styles.rowItem, styles.paddingBottomInit,]}>
                                    <MaterialIcons name="location-on" size={14} color={colors.primary} />
                                    <Text style={[styles.location, styles.fontsizeTen]}> New York, USA</Text>
                                </View>
                            </View>
                        </View>
                        <View>
                            <View style={[styles.rowItem, styles.paddingBottomInit, { justifyContent: 'flex-end', paddingBottom: 5} ]}>
                                <MaterialIcons name="lock" size={14} color={colors.primary} />
                                <Text style={[styles.location, styles.fontsizeTen]}> 3 Completed trades</Text>
                            </View>
                            <View style={[styles.rowItem, styles.paddingBottomInit ]}>
                                <Image source={require('../../../assets/images/bxs_time.png')} style={[styles.icon, {width: 12, height: 12}]}/>
                                <Text style={[styles.location, styles.fontsizeTen]}> 8 hrs avg completion</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.divider}/>
                    <View style={[styles.actionButtons, {justifyContent: 'center'}]}>
                        <Text style={[styles.txtAcceptOrDecline, {color: colors.primary, fontWeight: "bold",
                            fontSize: 12,}]}>{t('leave_review')}</Text>
                    </View>
                </View>
            </Pressable>
        );
    };
    const CancelledTradeItem = ({ cancelledTrade } : {cancelledTrade: any}) => {
        return (
            <View style={styles.cardOffer}>
                <View style={styles.headerOffer}>
                    <Text style={styles.date}>{cancelledTrade.date}</Text>
                    <Text style={styles.rate}>{cancelledTrade.rate}</Text>
                    <Text style={styles.rate}></Text>
                </View>


                <View style={styles.bodyOffer}>
                    <View style={styles.itemCenter}>
                        <View>
                            <Image
                                source={{ uri: "https://randomuser.me/api/portraits/women/2.jpg" }}
                                style={styles.avatar}/>
                            <Text style={styles.profileName}>Ateking12</Text>
                        </View>
                        <View style={styles.itemCenter}>
                            <View style={[styles.rowItem, styles.paddingBottomInit,]}>
                                <MaterialIcons name="location-on" size={14} color={colors.primary} />
                                <Text style={[styles.location, styles.fontsizeTen]}> New York, USA</Text>
                            </View>
                            <StarRating
                                rating={rating}
                                starSize={12}
                                color={colors.yellowRating}
                                onChange={() => {}}
                                starStyle={{ marginHorizontal: 1, paddingBottom: 5 }}/>
                        </View>
                    </View>

                    <View style={[styles.bodyOffer, styles.exchangeContainer, {marginHorizontal: 5, padding: 10,}]}>
                        <View style={styles.itemCenter}>
                            <Text style={[styles.currency, {fontSize: 18,}]}>{cancelledTrade.fromCurrency}</Text>
                            <Text style={[styles.currencyValue, {fontSize: 10}]}>{cancelledTrade.from}</Text>
                        </View>
                        <Image source={require('../../../assets/images/icon-transfer.png')} style={styles.arrow}/>
                        <View style={styles.itemCenter}>
                            <Text style={[styles.currency, {fontSize: 18,}]}>{cancelledTrade.toCurrency}</Text>
                            <Text style={[styles.currencyValue, {fontSize: 10}]}>{cancelledTrade.to}</Text>
                        </View>
                    </View>

                    <View style={styles.itemCenter}>
                        <View>
                            <Image
                                source={{ uri: "https://randomuser.me/api/portraits/women/6.jpg" }}
                                style={styles.avatar}/>
                            <Text style={styles.profileName}>Ateking12</Text>
                        </View>
                        <View style={styles.itemCenter}>
                            <View style={[styles.rowItem, styles.paddingBottomInit,]}>
                                <MaterialIcons name="location-on" size={14} color={colors.primary} />
                                <Text style={[styles.location, styles.fontsizeTen]}> New York, USA</Text>
                            </View>
                            <StarRating
                                rating={rating}
                                starSize={12}
                                color={colors.yellowRating}
                                onChange={() => {}}
                                starStyle={{ marginHorizontal: 1, paddingBottom: 5 }}/>
                        </View>
                    </View>
                </View>
            </View>
        );
    };


    if (!fontsLoaded) {
        return null;
    }

    const handleAddOffer = () => {
        console.log("Add Offer");
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <HeaderWithMenuButtonComponent
                title={t('trade_history')}
            />
            <ScrollView contentContainerStyle={styles.containerScrollView}>
                <View style={styles.containerDetail}>

                    {/* Tab Selector */}
                    <View style={styles.tabContainer}>
                        {tabData.map((tab) => (
                            <Pressable
                                key={tab.id}
                                style={[styles.tab, selectedTab === tab.id && styles.activeTab]}
                                onPress={() => setSelectedTab(tab.id)}>
                                <Text style={[styles.tabText, selectedTab === tab.id && styles.activeTabText]}>{tab.title}</Text>
                            </Pressable>
                        ))}
                    </View>

                    {/* Offers List */}
                    <FlatList
                        data={ selectedTab === '1' ? completedData : inCancelledData}
                        keyExtractor={(item) => item.toString()}
                        renderItem={({ item }) =>
                            selectedTab === '1' ? <CompletedTradeItem completedTrade={item}/> :
                                <CancelledTradeItem cancelledTrade={item}/>}
                        contentContainerStyle={styles.listContainer}
                        ListEmptyComponent={
                            <View style={styles.emptyList}>
                                <Text style={[styles.textNoOffer, {paddingHorizontal: 45}]}>{t('you_have_no_offers_matched_trades_or_discussions')}</Text>
                                <Image source={require('../../../assets/images/no_offer.png')} style={styles.emptyImage} />
                                <View style={{flexDirection: 'row', marginVertical: 10}}>
                                    <Text style={styles.textNoOffer}>{t('click_the')}  </Text>
                                    <Pressable onPress={() => handleAddOffer()}>
                                        <Image source={require('../../../assets/images/add_offer.png')} style={styles.addOfferImage} />
                                    </Pressable>
                                    <Text style={styles.textNoOffer}>  {t('Sign_to_create_an_offer')}</Text>
                                </View>
                            </View>
                        }
                        nestedScrollEnabled={true}
                        scrollEnabled={false} // Désactiver le défilement de la FlatList
                    />
                    {/* BottomSheet */}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    containerScrollView: {
        flexGrow: 1,
    },
    containerDetail: {
        paddingHorizontal: responsiveSize(4),
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    containerProfileCard: {
        alignItems: "center",
        marginVertical: 20,
    },
    cardProfile: {
        backgroundColor: colors.cardBackground,
        borderRadius: 20, // Bord arrondi général
        padding: 15,
        width: "100%",
        paddingBottom: 25, // Laisser de l'espace pour le caret
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    info: {
        flex: 1,
        marginLeft: 10,
    },
    editIcon: {
        width: 18,
        height: 18
    },
    userInfo: {
        paddingTop: 10
    },
    name: {
        color: colors.white,
        fontSize: 18,
        fontWeight: "bold",
        fontFamily: 'Montserrat',
    },
    location: {
        color: colors.white,
        fontSize: 14,
        fontWeight: 'medium',
        fontFamily: 'Montserrat',
    },
    icon: {
        width: 18,
        height: 18
    },
    rowItem: {
        flexDirection: 'row',
        paddingBottom: 10
    },
    expandedContent: {
        overflow: "hidden",
        paddingBottom: 10,
    },
    toggle: {
        position: "absolute",
        bottom: -12,
        backgroundColor: colors.cardBackground,
        padding: 8,
        borderRadius: 20,
    },

    tabContainer: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        borderRadius: responsiveSize(4),
        marginVertical: responsiveSize(4),
        padding: responsiveSize(1),
    },
    tab: {
        flex: 1,
        paddingVertical: responsiveSize(3),
        alignItems: 'center',
        borderRadius: responsiveSize(4),
    },
    activeTab: {
        backgroundColor: colors.primary,
    },
    tabText: {
        color: colors.gray,
        fontWeight: 'medium',
        fontSize: 13,
        fontFamily: 'Montserrat',
    },
    activeTabText: {
        fontWeight: 'bold',
        color: colors.white,
        fontSize: 13,
        fontFamily: 'Montserrat',
    },
    listContainer: {
        paddingBottom: 20,
    },
    cardOffer: {
        backgroundColor: colors.cardBackground,
        borderRadius: 12,
        padding: 15,
        marginBottom: 10,
    },
    headerOffer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    date: {
        color: colors.white,
        fontSize: 12,
        fontWeight: 'medium',
        fontFamily: 'Montserrat',
    },
    rate: {
        color: colors.primary,
        fontSize: 12,
        fontWeight: "bold",
        fontFamily: 'Montserrat',
    },
    matchesLabel: {
        color: colors.white,
        fontSize: 12,
        fontWeight: 'medium',
        fontFamily: 'Montserrat',
    },
    bodyOffer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10,
        width: '100%'
    },
    currency: {
        color: colors.white,
        fontSize: 24,
        fontWeight: "semibold",
        fontFamily: 'Montserrat',
    },
    currencyValue: {
        color: colors.white,
        fontSize: 14,
        fontWeight: "medium",
        fontFamily: 'Montserrat',
    },
    arrow: {
        width: 24,
        height: 24
    },
    matchesCircle: {
        width: 58,
        height: 58,
        borderRadius: 30,
        backgroundColor: colors.roseMatch,
        justifyContent: "center",
        alignItems: "center",
    },
    matchesZero: {
        backgroundColor: colors.roseMatch,
    },
    matchesText: {
        color: colors.black,
        fontWeight: "bold",
        fontSize: 24,
        fontFamily: 'Montserrat',
    },
    itemCenter: {
        alignItems: 'center'
    },
    profileName: {
        color: colors.white,
        fontWeight: "regular",
        fontSize: 10,
        fontFamily: 'Montserrat',
    },
    paddingBottomInit: {
        paddingBottom: 0
    },
    contentItems: {
        justifyContent: 'space-between',
        flexDirection: 'row',
        paddingTop: 10,
        alignItems: 'center'
    },
    fontsizeTen: {
        fontSize: 10
    },
    exchangeContainer: {
        backgroundColor: colors.white2,
        alignItems: 'center',
        justifyContent: 'space-evenly',
        marginHorizontal: 30,
        padding: 10,
        width: 'auto',
        borderRadius: 20
    },
    confirmedTrade: {
        backgroundColor: colors.bgTradeItem,
        padding: 0,
        paddingTop: 15
    },
    actionButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
    },
    acceptButtonOrDecline: {
        backgroundColor: "#A3E4A1",
        width: '49.5%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8
    },
    declineBgColor: {
        backgroundColor: "#F5B7B1",
        borderBottomRightRadius: 12,
    },
    txtAcceptOrDecline: {
        color: colors.green1,
        fontWeight: "semibold",
        fontSize: 16,
        fontFamily: 'Montserrat',
    },
    txtColorDecline: {
        color: colors.red3,
    },
    emptyList: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20
    },
    emptyImage: {
        width: 240,
        height: 240,
        resizeMode: 'contain',
    },
    addOfferImage: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },
    textNoOffer: {
        color: colors.white,
        fontWeight: "regular",
        fontSize: 14,
        fontFamily: 'Montserrat',
        textAlign: 'center'
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: colors.primary,
        marginTop: 10
    },
});


export default NotificationsScreen;
