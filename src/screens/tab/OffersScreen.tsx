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


interface Trade {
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

const OffersScreen = () => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const [selectedTab, setSelectedTab] = useState('1');
    const { userInfo } = useAuthContext();

    const [expanded, setExpanded] = useState(false);
    const [rating] = useState(5);
    const animation = useRef(new Animated.Value(0)).current; // Valeur animée
    // Interpolation pour l'animation de hauteur
    const heightAnimation = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 110], // Ajuste la hauteur selon ton besoin
    });

    const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null);
    const sheetRef = useRef<BottomSheet>(null);
    const [confirmedTrades, setConfirmedTrades] = useState<{ [key: string]: boolean }>({});

    // Etat pour simuler le chargement et les données réelles
    const [loading, setLoading] = useState(true);
    const [offers, setOffers] = useState<any[]>([]);

    const tabData = [
        { id: '1', title: t('my_offers') },
        { id: '2', title: t('matched_rades') },
        { id: '3', title: t('in_discussion') },
    ];

    /*const offersData = [
        { id: '1', date: '06/04/2023', from: '1200', fromCurrency: 'USD', to: '792,000', toCurrency: 'XAF', rate: '1 USD = 660 XAF', matches: 3 },
        { id: '2', date: '02/04/2023', from: '1,000', fromCurrency: 'USD', to: '649,000', toCurrency: 'XAF', rate: '1 USD = 649 XAF', matches: 0 },
        { id: '3', date: '06/04/2023', from: '500', fromCurrency: 'GBP', to: '365,000', toCurrency: 'XAF', rate: '1 GBP = 730 XAF', matches: 7 },
    ];*/
    const offersData: any[] = [];
    const matchedTradesData: Trade[] = [
        { id: '1', date: '06/04/2023', from: '1200', fromCurrency: 'USD', to: '792,000', toCurrency: 'XAF', rate: '1 USD = 660 XAF', matches: 3, user: "Tiksfon", location: "London, UK", completedTrades: 3 },
        { id: '2', date: '02/04/2023', from: '1,000', fromCurrency: 'USD', to: '649,000', toCurrency: 'XAF', rate: '1 USD = 649 XAF', matches: 0, user: "Matthew", location: "New York, USA", completedTrades: 6 },
    ];
    const inDiscussionData = [
        { id: '1', date: '06/04/2023', from: '1200', fromCurrency: 'USD', to: '792,000', toCurrency: 'XAF', rate: '1 USD = 660 XAF', matches: 3 },
    ];

    // Animation de déploiement / repliage
    const toggleExpand = () => {
        Animated.timing(animation, {
            toValue: expanded ? 0 : 1,
            duration: 300, // Durée en ms
            useNativeDriver: false,
        }).start();
        setExpanded(!expanded);
    };

    const openBottomSheet = (trade: any) => {
        setSelectedTrade(trade);
        sheetRef.current?.expand(); // Ouvre le BottomSheet
    };

    const handleConfirmTrade = () => {
        if (selectedTrade) {
            setConfirmedTrades((prev) => ({ ...prev, [selectedTrade.id]: true }));
            sheetRef.current?.close();
        }
    };

    const handleDeclineTrade = (tradeId: string) => {
        setConfirmedTrades((prev) => ({ ...prev, [tradeId]: false }));
    };

    const TradeOfferItem = ({ offer }: { offer: any }) => {
        return (
            <View style={styles.cardOffer}>
                <View style={styles.headerOffer}>
                    <Text style={styles.date}>{offer.date}</Text>
                    <Text style={styles.rate}>{offer.rate}</Text>
                    <Text style={styles.matchesLabel}>{t('matches')}</Text>
                </View>

                <View style={styles.bodyOffer}>
                    <View style={styles.itemCenter}>
                        <Text style={styles.currency}>{offer.fromCurrency}</Text>
                        <Text style={styles.currencyValue}>{offer.from}</Text>
                    </View>
                    <Image source={require('../../../assets/images/icon-transfer.png')} style={styles.arrow}/>
                    <View style={styles.itemCenter}>
                        <Text style={styles.currency}>{offer.toCurrency}</Text>
                        <Text style={styles.currencyValue}>{offer.to}</Text>
                    </View>
                    <View style={[styles.matchesCircle, offer.matches === 0 && styles.matchesZero]}>
                        <Text style={styles.matchesText}>{offer.matches}</Text>
                    </View>
                </View>
            </View>
        );
    };
    const MatchedTradesItem = ({ matchedTrades } : {matchedTrades: any}) => {
        return (
            <Pressable onPress={() => openBottomSheet(matchedTrades)}
                              disabled={confirmedTrades[matchedTrades.id]}
                              style={[styles.cardOffer, confirmedTrades[matchedTrades.id] ? styles.confirmedTrade : null]}>
                <View style={[confirmedTrades[matchedTrades.id] ? {paddingHorizontal: 15,} : null]}>
                    <View style={styles.headerOffer}>
                        <Text style={styles.date}>{matchedTrades.date}</Text>
                        <Text style={styles.rate}>{matchedTrades.rate}</Text>
                        <Text></Text>
                    </View>

                    <View style={styles.bodyOffer}>
                        <View style={styles.itemCenter}>
                            <Text style={styles.currency}>{matchedTrades.fromCurrency}</Text>
                            <Text style={styles.currencyValue}>{matchedTrades.from}</Text>
                        </View>
                        <Image source={require('../../../assets/images/icon-transfer.png')} style={styles.arrow}/>
                        <View style={styles.itemCenter}>
                            <Text style={styles.currency}>{matchedTrades.toCurrency}</Text>
                            <Text style={styles.currencyValue}>{matchedTrades.to}</Text>
                        </View>
                        <View style={styles.itemCenter}>
                            <Image
                                source={{ uri: "https://randomuser.me/api/portraits/women/5.jpg" }}
                                style={styles.avatar}
                            />
                            <Text style={styles.profileName}>Ateking12</Text>
                        </View>
                    </View>
                    <View style={styles.contentItems}>
                        <View style={[styles.rowItem, styles.paddingBottomInit ]}>
                            <MaterialIcons name="location-on" size={14} color={colors.primary} />
                            <Text style={[styles.location, styles.fontsizeTen]}> London, United Kingdom</Text>
                        </View>
                        <StarRating
                            rating={rating}
                            starSize={12}
                            color={colors.yellowRating}
                            onChange={() => {}}
                            starStyle={{ marginHorizontal: 1 }}/>
                    </View>
                    <View style={styles.contentItems}>
                        <View style={[styles.rowItem, styles.paddingBottomInit ]}>
                            <MaterialIcons name="lock" size={14} color={colors.primary} />
                            <Text style={[styles.location, styles.fontsizeTen]}> 15 Completed trades</Text>
                        </View>
                        <View style={[styles.rowItem, styles.paddingBottomInit ]}>
                            <Image source={require('../../../assets/images/bxs_time.png')} style={[styles.icon, {width: 12, height: 12}]}/>
                            <Text style={[styles.location, styles.fontsizeTen]}> 24 hrs average completion time</Text>
                        </View>
                    </View>
                </View>
                {confirmedTrades[matchedTrades.id] && (
                    <View style={styles.actionButtons}>
                        <TouchableOpacity style={[styles.acceptButtonOrDecline, {borderBottomLeftRadius: 12,}]}><Text style={styles.txtAcceptOrDecline}>✓ Accept</Text></TouchableOpacity>
                        <TouchableOpacity style={[styles.acceptButtonOrDecline, styles.declineBgColor]} onPress={() => handleDeclineTrade(matchedTrades.id)}><Text style={[styles.txtAcceptOrDecline, styles.txtColorDecline]}>✗ Decline</Text></TouchableOpacity>
                    </View>
                )}
            </Pressable>
        );
    };
    const InDiscussionItem = ({ discussion } : {discussion: any}) => {
        return (
            <View style={styles.cardOffer}>
                <View style={styles.headerOffer}>
                    <Text style={styles.date}>{discussion.date}</Text>
                    <Text style={styles.rate}>{discussion.rate}</Text>
                    <MaterialIcons name="email" size={24} color={colors.primary} />
                </View>


                <View style={styles.bodyOffer}>
                    <View style={[styles.itemCenter, {flexDirection: 'row'}]}>
                        <View style={{paddingRight: 10}}>
                            <Image
                                source={{ uri: "https://randomuser.me/api/portraits/women/2.jpg" }}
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
                        <Text style={styles.currency}>{discussion.fromCurrency}</Text>
                        <Text style={styles.currencyValue}>{discussion.from}</Text>
                    </View>
                    <Image source={require('../../../assets/images/icon-transfer.png')} style={styles.arrow}/>
                    <View style={styles.itemCenter}>
                        <Text style={styles.currency}>{discussion.toCurrency}</Text>
                        <Text style={styles.currencyValue}>{discussion.to}</Text>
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

            </View>
        );
    };

    // Composant shimmer imitant le design d'une offre
    const ShimmerTradeOfferItem = () => {
        return (
            <View style={styles.cardOffer}>
                <View style={styles.headerOffer}>
                    <ShimmerPlaceHolder
                        LinearGradient={LinearGradient as any}
                        visible={false}
                        duration={1000}
                        style={[styles.date, { width: 50, height: 12 }]}
                    />
                    <ShimmerPlaceHolder
                        LinearGradient={LinearGradient as any}
                        visible={false}
                        duration={1000}
                        style={[styles.rate, { width: 80, height: 12 }]}
                    />
                    <ShimmerPlaceHolder
                        LinearGradient={LinearGradient as any}
                        visible={false}
                        duration={1000}
                        style={[styles.matchesLabel, { width: 60, height: 12 }]}
                    />
                </View>
                <View style={styles.bodyOffer}>
                    <View style={styles.itemCenter}>
                        <ShimmerPlaceHolder
                            LinearGradient={LinearGradient as any}
                            visible={false}
                            duration={1000}
                            style={[styles.currency, { width: 30, height: 34, paddingBottom: 10 }]}
                        />
                        <ShimmerPlaceHolder
                            LinearGradient={LinearGradient as any}
                            visible={false}
                            duration={1000}
                            style={[styles.currencyValue, { width: 40, height: 14}]}
                        />
                    </View>
                    <ShimmerPlaceHolder
                        style={[styles.arrow, { width: 24, height: 24 }]}
                    />
                    <View style={styles.itemCenter}>
                        <ShimmerPlaceHolder
                            LinearGradient={LinearGradient as any}
                            visible={false}
                            duration={1000}
                            style={[styles.currency, { width: 30, height: 34, paddingBottom: 10 }]}
                        />
                        <ShimmerPlaceHolder
                            LinearGradient={LinearGradient as any}
                            visible={false}
                            duration={1000}
                            style={[styles.currencyValue, { width: 40, height: 14 }]}
                        />
                    </View>
                    <ShimmerPlaceHolder
                        LinearGradient={LinearGradient as any}
                        visible={false}
                        duration={1000}
                        style={[styles.matchesCircle, { width: 58, height: 58, borderRadius: 30 }]}
                    />
                </View>
            </View>
        );
    };


    useEffect(() => {
        console.log("Selected Trade:", selectedTrade);
    }, [selectedTrade]);

    useEffect(() => {
        // Simuler un appel API avec un délai
        const timer = setTimeout(() => {
            setOffers(offersData);
            setLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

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
                title={t('my_trades')}
            />
            <ScrollView contentContainerStyle={styles.containerScrollView}>
                <View style={styles.containerDetail}>
                    {/* Profile Card */}
                    <View style={styles.containerProfileCard}>
                        <View style={styles.cardProfile}>
                            {/* Header */}
                            <View style={styles.header}>
                                <Image
                                    source={{ uri: "https://randomuser.me/api/portraits/women/1.jpg" }}
                                    style={styles.avatar}
                                />
                                <View style={styles.info}>
                                    <Text style={styles.name}>{userInfo?.name}</Text>
                                    {/* Star Rating */}
                                    <StarRating
                                        rating={rating}
                                        starSize={16}
                                        color={colors.yellowRating}
                                        onChange={() => {}}
                                        starStyle={{ marginHorizontal: 1 }}/>
                                </View>
                                <TouchableOpacity>
                                    <Image source={require('../../../assets/images/edit.png')} style={styles.editIcon}/>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.userInfo}>
                                <View style={styles.rowItem}>
                                    <MaterialIcons name="location-on" size={18} color={colors.primary} />
                                    <Text style={styles.location}> {userInfo?.country}, {userInfo?.city}</Text>
                                </View>
                                <View style={styles.rowItem}>
                                    <Feather name="calendar" size={18} color={colors.primary} />
                                    <Text style={styles.location}> {userInfo?.joinedAt}</Text>
                                </View>

                                <View style={styles.rowItem}>
                                    <MaterialIcons name="lock" size={18} color={colors.primary} />
                                    <Text style={styles.location}> 15 Completed trades</Text>
                                </View>
                            </View>

                            {/* Contenu étendu animé */}
                            <Animated.View style={[styles.expandedContent, { height: heightAnimation }]}>
                                {expanded && (
                                    <>
                                        <View style={styles.rowItem}>
                                            <Image source={require('../../../assets/images/mdi_heart.png')} style={styles.icon}/>
                                            <Text style={styles.location}> {userInfo?.currency}</Text>
                                        </View>

                                        <View style={styles.rowItem}>
                                            <Image source={require('../../../assets/images/banking_change.png')} style={styles.icon}/>
                                            <Text style={styles.location}> 3 Offers</Text>
                                        </View>

                                        <View style={styles.rowItem}>
                                            <Image source={require('../../../assets/images/bxs_time.png')} style={styles.icon}/>
                                            <Text style={styles.location}> 24 hrs average completion time</Text>
                                        </View>

                                        <View style={styles.rowItem}>
                                            <Image source={require('../../../assets/images/x.png')} style={styles.icon}/>
                                            <Text style={styles.location}> 2 Cancelled matches</Text>
                                        </View>
                                    </>
                                )}
                            </Animated.View>
                        </View>

                        {/* Bouton Toggle dans la découpe */}
                        <TouchableOpacity style={styles.toggle} onPress={toggleExpand}>
                            <MaterialIcons name={expanded ? "keyboard-arrow-up" : "keyboard-arrow-down"} size={24} color={colors.white} />
                        </TouchableOpacity>
                    </View>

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
                        data={ selectedTab === '1' ? (loading ? [1, 2, 3, 4] : offers) : (selectedTab === '2' ? matchedTradesData : inDiscussionData)}
                        keyExtractor={(item) => loading ? item.toString() : item.id}
                        renderItem={({ item }) =>
                            selectedTab === '1' ? (loading ? <ShimmerTradeOfferItem /> : <TradeOfferItem offer={item}/> ) :
                            (selectedTab === '2' ? <MatchedTradesItem matchedTrades={item}/>
                                : <InDiscussionItem discussion={item}/>)}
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
            <TradeBottomSheetComponent trade={selectedTrade} sheetRef={sheetRef} handleConfirmTrade={handleConfirmTrade} />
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
    }
});

export default OffersScreen;
