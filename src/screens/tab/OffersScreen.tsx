import React, {useEffect, useRef, useState} from "react";
import {
    Animated,
    FlatList,
    Image,
    Pressable,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
    StyleSheet
} from "react-native";
import axios from "axios";
import {useNavigation} from "@react-navigation/native";
import {useTranslation} from "react-i18next";
import Toast from "react-native-toast-message";
import BottomSheet from "@gorhom/bottom-sheet";
import {MaterialIcons, Feather} from "@expo/vector-icons";
import StarRating from "react-native-star-rating-widget";
import ShimmerPlaceHolder from "react-native-shimmer-placeholder";
import {LinearGradient} from 'expo-linear-gradient';
import HeaderWithMenuButtonComponent from "../../components/HeaderWithMenuButtonComponent";
//import TradeBottomSheetComponent from "../../components/TradeBottomSheetComponent";
import colors from "../../styles/colors";
import {useAuthContext} from "../../store/AuthContext";
import {responsiveSize} from "../../utils/responsiveSize";
import {DisplayOffer} from "../../models/displayOfferModel";
import {Offer} from "../../models/offerModel";

const transformOffers = (offersData: Offer[]): DisplayOffer[] =>
    offersData.map((offer) => ({
        id: offer.id,
        status: offer.status,
        fromAmount: offer.fromAmount,
        fromCurrency: offer.from,
        toAmount: offer.toAmount,
        toCurrency: offer.to,
        rate: offer.rate ?? 0,
        createdAt: offer.createdAt.toISOString(),
        date: offer.createdAt.toLocaleDateString(),
        matches: offer.matchesCount ?? 0,
    }));

const OffersScreen = () => {
    const navigation = useNavigation();
    const {t} = useTranslation();
    const fontsLoaded = true; // Remplace useCustomFonts() si nécessaire
    const [selectedTab, setSelectedTab] = useState("1");

    // Données du contexte pour les offres (my offers) et création d'offre
    const {userInfo, createOffer, offers, fetchOffers, conversionData, fetchMatchedTradesAndDiscussions} = useAuthContext();

    // États locaux pour l'animation du profil
    const [expanded, setExpanded] = useState(false);
    const animation = useRef(new Animated.Value(0)).current;
    const heightAnimation = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 110],
    });

    // Pour la confirmation d'une offre dans le BottomSheet
    const [selectedOffer, setSelectedOffer] = useState<DisplayOffer | null>(null);
    const sheetRef = useRef<BottomSheet>(null);
    const [confirmedOffers, setConfirmedOffers] = useState<{ [key: string]: boolean }>({});

    // Loading général (pour les offres et trades)
    const [loading, setLoading] = useState(true);

    // État pour stocker les trades (échanges et discussions)
    //const [trades, setTrades] = useState<Offer[]>([]);

    // Données des onglets
    const tabData = [
        {id: "1", title: t("my_offers")},
        {id: "2", title: t("matched_trades")},
        {id: "3", title: t("in_discussion")},
    ];

    // -----------------------
    // Fonctions d'animation et d'ouverture du BottomSheet
    // -----------------------
    const toggleExpand = () => {
        Animated.timing(animation, {
            toValue: expanded ? 0 : 1,
            duration: 300,
            useNativeDriver: false,
        }).start();
        setExpanded(!expanded);
    };

    const openBottomSheet = (offer: DisplayOffer) => {
        setSelectedOffer(offer);
        sheetRef.current?.expand();
    };

    const handleConfirmOffer = () => {
        if (selectedOffer) {
            setConfirmedOffers((prev) => ({...prev, [selectedOffer.id]: true}));
            sheetRef.current?.close();
        }
    };

    const handleDeclineOffer = (offerId: string) => {
        setConfirmedOffers((prev) => ({...prev, [offerId]: false}));
    };


    // Affichage d'une offre (onglet "my offers")
    const TradeOfferItem = ({offer}: { offer: DisplayOffer }) => {
        return (
            <View style={styles.cardOffer}>
                <View style={styles.headerOffer}>
                    <Text style={styles.date}>{offer.date}</Text>
                    <Text style={styles.rate}>{offer.rate}</Text>
                    <Text style={styles.matchesLabel}>{t("matches")}</Text>
                </View>
                <View style={styles.bodyOffer}>
                    <View style={styles.itemCenter}>
                        <Text style={styles.currency}>{offer.fromCurrency}</Text>
                        <Text style={styles.currencyValue}>{offer.fromAmount.toFixed(2)}</Text>
                    </View>
                    <Image
                        source={require("../../../assets/images/icon-transfer.png")}
                        style={styles.arrow}
                    />
                    <View style={styles.itemCenter}>
                        <Text style={styles.currency}>{offer.toCurrency}</Text>
                        <Text style={styles.currencyValue}>{offer.toAmount.toFixed(2)}</Text>
                    </View>
                    <View
                        style={[
                            styles.matchesCircle,
                            offer.matches === 0 && styles.matchesZero,
                        ]}
                    >
                        <Text style={styles.matchesText}>{offer.matches}</Text>
                    </View>
                </View>
            </View>
        );
    };

    // Affichage d'une offre "matched" (onglet "matched trades")
    const MatchedTradesItem = ({offer}: { offer: DisplayOffer }) => {
        return (
            <Pressable
                onPress={() => openBottomSheet(offer)}
                disabled={confirmedOffers[offer.id]}
                style={[
                    styles.cardOffer,
                    confirmedOffers[offer.id] ? styles.confirmedTrade : null,
                ]}
            >
                <View style={confirmedOffers[offer.id] ? {paddingHorizontal: 15} : {}}>
                    <View style={styles.headerOffer}>
                        <Text style={styles.date}>{offer.date}</Text>
                        <Text style={styles.rate}>
                            {`1 ${offer.fromCurrency} = ${offer.rate.toFixed(4)} ${offer.toCurrency}`}
                        </Text>
                        <Text></Text>
                    </View>
                    <View style={styles.bodyOffer}>
                        <View style={styles.itemCenter}>
                            <Text style={styles.currency}>{offer.fromCurrency}</Text>
                            <Text style={styles.currencyValue}>
                                {offer.fromAmount.toFixed(2)}
                            </Text>
                        </View>
                        <Image
                            source={require("../../../assets/images/icon-transfer.png")}
                            style={styles.arrow}
                        />
                        <View style={styles.itemCenter}>
                            <Text style={styles.currency}>{offer.toCurrency}</Text>
                            <Text style={styles.currencyValue}>
                                {offer.toAmount.toFixed(2)}
                            </Text>
                        </View>
                        <View style={styles.itemCenter}>
                            <Image
                                source={{uri: "https://randomuser.me/api/portraits/women/5.jpg"}}
                                style={styles.avatar}
                            />
                            <Text style={styles.profileName}>Ateking12</Text>
                        </View>
                    </View>
                    <View style={styles.contentItems}>
                        <View style={[styles.rowItem, styles.paddingBottomInit]}>
                            <MaterialIcons name="location-on" size={14} color={colors.primary}/>
                            <Text style={[styles.location, styles.fontsizeTen]}>
                                {userInfo?.city || "London, United Kingdom"}
                            </Text>
                        </View>
                        <StarRating
                            rating={userInfo?.rating || 5}
                            starSize={12}
                            color={colors.yellowRating}
                            onChange={() => {
                            }}
                            starStyle={{marginHorizontal: 1}}
                        />
                    </View>
                    <View style={styles.contentItems}>
                        <View style={[styles.rowItem, styles.paddingBottomInit]}>
                            <MaterialIcons name="lock" size={14} color={colors.primary}/>
                            <Text style={[styles.location, styles.fontsizeTen]}>
                                {userInfo?.completedTrades || 15} Completed trades
                            </Text>
                        </View>
                    </View>
                </View>
                {confirmedOffers[offer.id] && (
                    <View style={styles.actionButtons}>
                        <TouchableOpacity
                            style={[styles.acceptButtonOrDecline, {borderBottomLeftRadius: 12}]}
                        >
                            <Text style={styles.txtAcceptOrDecline}>✓ Accept</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.acceptButtonOrDecline, styles.declineBgColor]}
                            onPress={() => handleDeclineOffer(offer.id)}
                        >
                            <Text style={[styles.txtAcceptOrDecline, styles.txtColorDecline]}>
                                ✗ Decline
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}
            </Pressable>
        );
    };

    // Affichage d'une discussion
    const InDiscussionItem = ({offer}: { offer: DisplayOffer }) => {
        return (
            <View style={styles.cardOffer}>
                <View style={styles.headerOffer}>
                    <Text style={styles.date}>
                        {offer.date}
                    </Text>
                    <Text style={styles.rate}>
                        {`1 ${offer.fromCurrency} = ${offer.rate.toFixed(4)} ${offer.toCurrency}`}
                    </Text>
                    <MaterialIcons
                        name="email"
                        size={24}
                        color={colors.primary}
                    />
                </View>
                <View style={styles.bodyOffer}>
                    <View style={[styles.itemCenter, {flexDirection: "row"}]}>
                        <View style={{paddingRight: 10}}>
                            <Image
                                source={{
                                    uri: "https://randomuser.me/api/portraits/women/2.jpg",
                                }}
                                style={styles.avatar}
                            />
                            <Text style={styles.profileName}>Ateking12</Text>
                        </View>
                        <View>
                            <StarRating
                                rating={userInfo?.rating || 5}
                                starSize={12}
                                color={colors.yellowRating}
                                onChange={() => {
                                }}
                                starStyle={{marginHorizontal: 1, paddingBottom: 5}}
                            />
                            <View style={[styles.rowItem, styles.paddingBottomInit]}>
                                <MaterialIcons
                                    name="location-on"
                                    size={14}
                                    color={colors.primary}
                                />
                                <Text style={[styles.location, styles.fontsizeTen]}>
                                    {" "}
                                    {userInfo?.city || "New York, USA"}
                                </Text>
                            </View>
                        </View>
                    </View>
                    <View>
                        <View
                            style={[
                                styles.rowItem,
                                styles.paddingBottomInit,
                                {justifyContent: "flex-end", paddingBottom: 5},
                            ]}
                        >
                            <MaterialIcons
                                name="lock"
                                size={14}
                                color={colors.primary}
                            />
                            <Text style={[styles.location, styles.fontsizeTen]}>
                                {" "}
                                {Number(userInfo?.completedTrades) || 3} Completed trades
                            </Text>
                        </View>
                        <View style={[styles.rowItem, styles.paddingBottomInit]}>
                            <Image
                                source={require("../../../assets/images/bxs_time.png")}
                                style={[styles.icon, {width: 12, height: 12}]}
                            />
                            <Text style={[styles.location, styles.fontsizeTen]}>
                                {" "}
                                8 hrs avg completion
                            </Text>
                        </View>
                    </View>
                </View>
                <View style={[styles.bodyOffer, styles.exchangeContainer]}>
                    <View style={styles.itemCenter}>
                        <Text style={styles.currency}>{offer.fromCurrency}</Text>
                        <Text style={styles.currencyValue}>
                            {offer.fromAmount.toFixed(2)}
                        </Text>
                    </View>
                    <Image
                        source={require("../../../assets/images/icon-transfer.png")}
                        style={styles.arrow}
                    />
                    <View style={styles.itemCenter}>
                        <Text style={styles.currency}>{offer.toCurrency}</Text>
                        <Text style={styles.currencyValue}>
                            {offer.toAmount.toFixed(2)}
                        </Text>
                    </View>
                </View>
                {/* Deuxième échange dans la discussion (si besoin) */}
                <View style={styles.bodyOffer}>
                    <View style={[styles.itemCenter, {flexDirection: "row"}]}>
                        <View style={{paddingRight: 10}}>
                            <Image
                                source={{
                                    uri: "https://randomuser.me/api/portraits/women/3.jpg",
                                }}
                                style={styles.avatar}
                            />
                            <Text style={styles.profileName}>Ateking12</Text>
                        </View>
                        <View>
                            <StarRating
                                rating={userInfo?.rating || 5}
                                starSize={12}
                                color={colors.yellowRating}
                                onChange={() => {
                                }}
                                starStyle={{marginHorizontal: 1, paddingBottom: 5}}
                            />
                            <View style={[styles.rowItem, styles.paddingBottomInit]}>
                                <MaterialIcons
                                    name="location-on"
                                    size={14}
                                    color={colors.primary}
                                />
                                <Text style={[styles.location, styles.fontsizeTen]}>
                                    {" "}
                                    {userInfo?.city || "New York, USA"}
                                </Text>
                            </View>
                        </View>
                    </View>
                    <View>
                        <View
                            style={[
                                styles.rowItem,
                                styles.paddingBottomInit,
                                {justifyContent: "flex-end", paddingBottom: 5},
                            ]}
                        >
                            <MaterialIcons
                                name="lock"
                                size={14}
                                color={colors.primary}
                            />
                            <Text style={[styles.location, styles.fontsizeTen]}>
                                {" "}
                                {Number(userInfo?.completedTrades) || 3} Completed trades
                            </Text>
                        </View>
                        <View style={[styles.rowItem, styles.paddingBottomInit]}>
                            <Image
                                source={require("../../../assets/images/bxs_time.png")}
                                style={[styles.icon, {width: 12, height: 12}]}
                            />
                            <Text style={[styles.location, styles.fontsizeTen]}>
                                {" "}
                                8 hrs avg completion
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        );
    };

    // Composant shimmer pour l'affichage pendant le chargement
    const ShimmerTradeOfferItem = () => {
        return (
            <View style={styles.cardOffer}>
                <View style={styles.headerOffer}>
                    <ShimmerPlaceHolder
                        LinearGradient={LinearGradient}
                        visible={false}
                        duration={1500}
                        style={[styles.date, {width: 50, height: 12}]}
                    />
                    <ShimmerPlaceHolder
                        LinearGradient={LinearGradient}
                        visible={false}
                        duration={1000}
                        style={[styles.rate, {width: 80, height: 12}]}
                    />
                    <ShimmerPlaceHolder
                        LinearGradient={LinearGradient}
                        visible={false}
                        duration={1000}
                        style={[styles.matchesLabel, {width: 60, height: 12}]}
                    />
                </View>
                <View style={styles.bodyOffer}>
                    <View style={styles.itemCenter}>
                        <ShimmerPlaceHolder
                            LinearGradient={LinearGradient}
                            visible={false}
                            duration={1000}
                            style={[styles.currency, {width: 30, height: 34, paddingBottom: 10}]}
                        />
                        <ShimmerPlaceHolder
                            LinearGradient={LinearGradient}
                            visible={false}
                            duration={1000}
                            style={[styles.currencyValue, {width: 40, height: 14}]}
                        />
                    </View>
                    <ShimmerPlaceHolder
                        style={[styles.arrow, {width: 24, height: 24}]}
                    />
                    <View style={styles.itemCenter}>
                        <ShimmerPlaceHolder
                            LinearGradient={LinearGradient}
                            visible={false}
                            duration={1000}
                            style={[styles.currency, {width: 30, height: 34, paddingBottom: 10}]}
                        />
                        <ShimmerPlaceHolder
                            LinearGradient={LinearGradient}
                            visible={false}
                            duration={1000}
                            style={[styles.currencyValue, {width: 40, height: 14}]}
                        />
                    </View>
                    <ShimmerPlaceHolder
                        LinearGradient={LinearGradient}
                        visible={false}
                        duration={1000}
                        style={[styles.matchesCircle, {width: 58, height: 58, borderRadius: 30}]}
                    />
                </View>
            </View>
        );
    };

    // Chargement des offres de l'utilisateur (onglet 1)
    useEffect(() => {
        const loadOffers = async () => {
            try {
                setLoading(true);
                await fetchOffers();
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        // Rafraîchissement à chaque fois que l'écran devient visible
        const unsubscribe = navigation.addListener("focus", loadOffers);
        loadOffers();
        return unsubscribe;
    }, [navigation, fetchOffers]);

    // Chargement des trades (pour onglets 2 et 3)
    useEffect(() => {
        const loadTrades = async () => {
            if (selectedTab === "2" || selectedTab === "3") {
                try {
                    setLoading(true);
                    await fetchMatchedTradesAndDiscussions();
                    // On suppose que la réponse est un tableau de Trade
                    //setTrades(response.data);
                } catch (error) {
                    console.error("Error fetching trades:", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        loadTrades();
    }, [selectedTab]);


    // Transformation des offres pour l'affichage
    const transformedOffers = transformOffers(offers);
    const myOffers = transformedOffers.filter((item) => item.status === "pending");

    const transformedTrades = transformOffers(offers);
    //const transformedTrades = transformOffers(trades);
    const matchedTradesList = transformedTrades.filter((offer) => offer.status === "matched");
    const inDiscussionList = transformedTrades.filter((offer) => offer.status === "in_discussion");


    // Fonction de création d'offre à partir des données de conversion stockées dans le contexte
    const handleCreateOffer = async () => {
        if (!conversionData || conversionData.fromAmount <= 0) {
            Toast.show({type: "error", text1: t("invalid_amount")});
            return;
        }
        try {
            await createOffer({
                from: conversionData.fromCurrency,
                to: conversionData.toCurrency,
                fromAmount: conversionData.fromAmount,
                toAmount: Number(conversionData.toAmount),
                rate: conversionData.rate,
                // status: "pending", // Statut par défaut
                // createdAt: new Date().toISOString(),
            });
            Toast.show({
                type: "success",
                text1: t("offer_created"),
                position: "bottom",
            });
            // Rafraîchir la liste après création
            await fetchOffers();
        } catch (error) {
            Toast.show({
                type: "error",
                text1: t("offer_creation_failed"),
                position: "bottom",
            });
        }
    };

    if (!fontsLoaded) {
        return null;
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <HeaderWithMenuButtonComponent title={t("my_trades")}/>
            <ScrollView contentContainerStyle={styles.containerScrollView}>
                <View style={styles.containerDetail}>
                    {/* Profile Card */}
                    <View style={styles.containerProfileCard}>
                        <View style={styles.cardProfile}>
                            <View style={styles.header}>
                                <Image
                                    source={{uri: "https://randomuser.me/api/portraits/women/1.jpg"}}
                                    style={styles.avatar}
                                />
                                <View style={styles.info}>
                                    <Text style={styles.name}>{userInfo?.name}</Text>
                                    <StarRating
                                        rating={userInfo?.rating || 5}
                                        starSize={16}
                                        color={colors.yellowRating}
                                        onChange={() => {
                                        }}
                                        starStyle={{marginHorizontal: 1}}
                                    />
                                </View>
                                <TouchableOpacity>
                                    <Image
                                        source={require("../../../assets/images/edit.png")}
                                        style={styles.editIcon}
                                    />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.userInfo}>
                                <View style={styles.rowItem}>
                                    <MaterialIcons name="location-on" size={18} color={colors.primary}/>
                                    <Text style={styles.location}>
                                        {userInfo?.country}, {userInfo?.city}
                                    </Text>
                                </View>
                                <View style={styles.rowItem}>
                                    <Feather name="calendar" size={18} color={colors.primary}/>
                                    <Text style={styles.location}>{userInfo?.joinedAt}</Text>
                                </View>
                                <View style={styles.rowItem}>
                                    <MaterialIcons name="lock" size={18} color={colors.primary}/>
                                    <Text style={styles.location}>
                                        {userInfo?.completedTrades} Completed trades
                                    </Text>
                                </View>
                            </View>
                            <Animated.View style={[styles.expandedContent, {height: heightAnimation}]}>
                                {expanded && (
                                    <>
                                        <View style={styles.rowItem}>
                                            <Image
                                                source={require("../../../assets/images/mdi_heart.png")}
                                                style={styles.icon}
                                            />
                                            <Text style={styles.location}>
                                                {userInfo?.favCurrencies ?? userInfo?.currency}
                                            </Text>
                                        </View>
                                        <View style={styles.rowItem}>
                                            <Image
                                                source={require("../../../assets/images/banking_change.png")}
                                                style={styles.icon}
                                            />
                                            <Text style={styles.location}>
                                                {userInfo?.numOfOffers} {t("offers")}
                                            </Text>
                                        </View>
                                        <View style={styles.rowItem}>
                                            <Image
                                                source={require("../../../assets/images/bxs_time.png")}
                                                style={styles.icon}
                                            />
                                            <Text style={styles.location}>
                                                {userInfo?.averageCompletionTime} {t("average_completion_time")}
                                            </Text>
                                        </View>
                                        <View style={styles.rowItem}>
                                            <Image
                                                source={require("../../../assets/images/x.png")}
                                                style={styles.icon}
                                            />
                                            <Text style={styles.location}>
                                                {userInfo?.cancelledTrades} {t("cancelled_matches")}
                                            </Text>
                                        </View>
                                    </>
                                )}
                            </Animated.View>
                        </View>
                        <TouchableOpacity style={styles.toggle} onPress={toggleExpand}>
                            <MaterialIcons
                                name={expanded ? "keyboard-arrow-up" : "keyboard-arrow-down"}
                                size={24}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Tab Selector */}
                    <View style={styles.tabContainer}>
                        {tabData.map((tab) => (
                            <Pressable
                                key={tab.id}
                                style={[styles.tab, selectedTab === tab.id && styles.activeTab]}
                                onPress={() => setSelectedTab(tab.id)}
                            >
                                <Text style={[styles.tabText, selectedTab === tab.id && styles.activeTabText]}>
                                    {tab.title}
                                </Text>
                            </Pressable>
                        ))}
                    </View>

                    {/* Affichage selon l'onglet */}
                    {loading ? (
                        <View>
                            <ShimmerTradeOfferItem/>
                            <ShimmerTradeOfferItem/>
                            <ShimmerTradeOfferItem/>
                            <ShimmerTradeOfferItem/>
                        </View>
                    ) : (
                        <FlatList
                            data={
                                selectedTab === "1"
                                    ? myOffers
                                    : selectedTab === "2"
                                        ? matchedTradesList
                                        : inDiscussionList
                            }
                            keyExtractor={(item: DisplayOffer) => item.id}
                            renderItem={({item}: { item: DisplayOffer }) =>
                                selectedTab === "1" ? (
                                    <TradeOfferItem offer={item}/>
                                ) : selectedTab === "2" ? (
                                    <MatchedTradesItem offer={item}/>
                                ) : (
                                    <InDiscussionItem offer={item}/>
                                )
                            }
                            contentContainerStyle={styles.listContainer}
                            ListEmptyComponent={
                                <View style={styles.emptyList}>
                                    <Text style={[styles.textNoOffer, {paddingHorizontal: 45}]}>
                                        {t("you_have_no_offers_matched_trades_or_discussions")}
                                    </Text>
                                    <Image
                                        source={require("../../../assets/images/no_offer.png")}
                                        style={styles.emptyImage}
                                    />
                                    <View style={{flexDirection: "row", marginVertical: 10}}>
                                        <Text style={styles.textNoOffer}>{t("click_the")} </Text>
                                        <Pressable onPress={handleCreateOffer}>
                                            <Image
                                                source={require("../../../assets/images/add_offer.png")}
                                                style={styles.addOfferImage}
                                            />
                                        </Pressable>
                                        <Text style={styles.textNoOffer}> {t("Sign_to_create_an_offer")}</Text>
                                    </View>
                                </View>
                            }
                            nestedScrollEnabled={true}
                            scrollEnabled={false}
                        />
                    )}
                </View>
            </ScrollView>

            {/*a déboquer pour utilisation*/}
            {/*<TradeBottomSheetComponent
                offer={selectedOffer}
                sheetRef={sheetRef}
                handleConfirmOffer={handleConfirmOffer}
            />*/}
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
