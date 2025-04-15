import React, {useEffect, useMemo, useState} from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Modal,
    Image,
    ScrollView,
    ActivityIndicator
} from "react-native";
import {Ionicons} from "@expo/vector-icons";
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../../hooks/useCustomFonts";
import HeaderWithMenuButtonComponent from "../../components/HeaderWithMenuButtonComponent";
import colors from "../../styles/colors";
import CountryFlag from "react-native-country-flag";
import {useAuthContext} from "../../store/AuthContext";
import Toast from "react-native-toast-message";
import {Convert} from "../../models/convertModel";
import CustomDropdown from "../../components/CustomDropdown";


const HomeScreen = ({navigation}: { navigation: any }) => {
    const {getConvertCurrency, isLoadingConvertCurrency, currencyData, fromCurrency, toCurrency, setConversionData} = useAuthContext();
    const [amount, setAmount] = useState("0");
    const [exchangeRate, setExchangeRate] = useState(currencyData[fromCurrency] / currencyData[toCurrency]);
    const [modalVisible, setModalVisible] = useState(false);
    const [tempRate, setTempRate] = useState(exchangeRate.toString());
    const [tempAmount, setTempAmount] = useState(amount.toString());
    const [modalAmountVisible, setModalAmountVisible] = useState(false);
    const convertedAmount = (parseFloat(amount) * exchangeRate).toLocaleString();
    // const convertedAmount = useMemo(() => {
    //     const numericAmount = parseFloat(amount) || 0;
    //     return (numericAmount * exchangeRate).toLocaleString(undefined, {
    //         minimumFractionDigits: 2,
    //         maximumFractionDigits: 4
    //     });
    // }, [amount, exchangeRate]);
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();

    const handleConvert = async (convert: Convert) => {
        try {
            const response = await getConvertCurrency(convert);
            if (response.success && Object.keys(response.data!).length !== 0) {
                setExchangeRate(response.data?.rate!);
                setConversionData({
                    fromCurrency,
                    toCurrency,
                    fromAmount: parseFloat(amount),
                    rate: response.data?.rate,
                    toAmount: convertedAmount,
                });
                Toast.show({
                    type: 'success',
                    text1: t('convert_success'),
                    text2: response.message,
                    autoHide: true,
                    visibilityTime: 4000,
                    position: 'top',
                });
            } else {
                setExchangeRate(currencyData[fromCurrency] / currencyData[toCurrency]);
                Toast.show({
                    type: 'error',
                    text1: t('convert_failed'),
                    text2: response.message,
                    autoHide: true,
                    visibilityTime: 4000,
                    position: 'top',
                });
            }
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: t('convert_failed'),
                text2: error.message,
                autoHide: true,
                visibilityTime: 4000,
                position: 'top',
            });
        }
    };

    useEffect(() => {
        handleConvert({
            "from": fromCurrency,
            "to": toCurrency
        }).then(r => console.log(`Convert currency from=${fromCurrency} - to=${toCurrency}`));
    }, [fromCurrency, toCurrency]);

    const handleSelectCurrency = (currencyType: string) => {
        navigation.navigate('CurrencySelectorBase', {
            type: currencyType
        });
    };

    if (!fontsLoaded) {
        return null;
    }

    return (
        <View style={styles.container}>
            <HeaderWithMenuButtonComponent
                title={t('create_offer')}
            />
            <ScrollView style={styles.containerConvert}>
                <View style={styles.card}>
                    <Text style={styles.rateText}>
                        1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
                    </Text>

                    <View style={styles.containerIHave}>
                        <Text style={styles.label}>{t('i_have')}</Text>
                        <View style={styles.inputContainer}>
                            <CountryFlag isoCode={fromCurrency.slice(0, 2)} size={20} style={styles.flag}/>
                            <CustomDropdown
                                selectedValue={fromCurrency}
                                onPress={() => handleSelectCurrency("fromCurrency")}
                            />
                            <View style={{flex: 1.4}}>
                                <TouchableOpacity style={styles.rateBox} onPress={() => setModalAmountVisible(true)}>
                                    <Image style={styles.editIcon}
                                           source={require('../../../assets/images/edit-icon2.png')}/>
                                    <Text style={styles.rateTextValue}>{amount}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    <View style={styles.dividerContainer}>
                        <View style={styles.divider}/>
                        {
                            isLoadingConvertCurrency ?
                                (<ActivityIndicator size="large" color={colors.primary} style={styles.loader} />) :
                                <TouchableOpacity style={styles.swapButton}>
                                    <Ionicons name="swap-vertical" size={20} color={colors.white}/>
                                </TouchableOpacity>
                        }
                        <View style={styles.divider}/>
                    </View>


                    <View style={styles.containerIWant}>
                        <Text style={styles.label}>{t('i_want')}</Text>
                        <View style={styles.inputContainer}>
                            <CountryFlag isoCode={toCurrency.slice(0, 2)} size={20} style={styles.flag}/>
                            <CustomDropdown
                                selectedValue={toCurrency}
                                onPress={() => handleSelectCurrency("toCurrency")}
                            />
                            <View style={styles.txtAmountConvert}>
                                <Text style={styles.convertedAmount}>{convertedAmount}</Text>
                            </View>
                        </View>
                    </View>

                </View>

                <View style={styles.containerHeaderExchange}>
                    <Text style={styles.label}>{t('my_exchange_rate')}</Text>
                    <Text style={styles.label2}>({t('you_can_change_this_rate')})</Text>
                </View>

                <View style={styles.exchangeRateContainer}>
                    <View style={styles.exchangeRateContainerCard1}>
                        <Text style={[styles.text, {paddingBottom: 15}]}>{fromCurrency}</Text>
                        <Text style={[styles.text, {textAlign: 'center'}]}>1</Text>
                    </View>

                    <View style={styles.exchangeRateContainerCard2}>
                        <Text style={[styles.text, {paddingBottom: 15, textAlign: 'center'}]}>{toCurrency}</Text>
                        <TouchableOpacity style={styles.rateBox} onPress={() => setModalVisible(true)}>
                            <Image style={styles.editIcon} source={require('../../../assets/images/edit-icon2.png')}/>
                            <Text style={styles.rateTextValue}>{exchangeRate.toFixed(4)}</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <Text style={styles.infoText}>{t('reference_rate_only')}</Text>
                <Text style={styles.fee}>$0
                    {t('match_fee')} </Text>
                <Text style={[styles.infoText, {fontSize: 12}]}>
                    <Text style={{fontWeight: 'bold'}}>({t('05_of_the_value_of_the_transaction')})</Text>
                     {t('when_you_match_with_a_buyer')}
                </Text>

                <Modal visible={modalAmountVisible} transparent animationType="slide">
                    <View style={styles.modalContainer}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>{t('amount')}</Text>
                            <TextInput
                                style={styles.modalInput}
                                keyboardType="numeric"
                                value={tempAmount}
                                onChangeText={setTempAmount}
                            />
                            {/* Boutons */}
                            <View style={styles.modalButtons}>
                                <TouchableOpacity
                                    style={[styles.buttonContainer, {backgroundColor: colors.gray2, marginLeft: 5}]}
                                    onPress={() => setModalAmountVisible(false)}>
                                    <Text style={styles.buttonTextStyle}>{t('cancel')}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.buttonContainer, {marginRight: 5}]}
                                    onPress={() => {
                                        setAmount(tempAmount || "0");
                                        // const numericValue = parseFloat(tempAmount);
                                        // if (!isNaN(numericValue) && numericValue >= 0) {
                                        //     setAmount(tempAmount);
                                        // } else {
                                        //     setAmount("0");
                                        // }
                                        setModalAmountVisible(false);
                                    }}>
                                    <Text style={[styles.buttonTextStyle, {color: colors.white}]}>{t('validate')}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>

                <Modal visible={modalVisible} transparent animationType="fade">
                    <View style={styles.modalContainer}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>{t('edit_exchange_rate')}</Text>
                            <TextInput
                                style={styles.modalInput}
                                keyboardType="numeric"
                                value={tempRate}
                                onChangeText={setTempRate}
                            />
                            {/* Boutons */}
                            <View style={styles.modalButtons}>
                                <TouchableOpacity
                                    style={[styles.buttonContainer, {backgroundColor: colors.gray2, marginLeft: 5}]}
                                    onPress={() => setModalVisible(false)}>
                                    <Text style={styles.buttonTextStyle}>{t('cancel')}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.buttonContainer, {marginRight: 5}]}
                                    onPress={() => {
                                        setExchangeRate(parseFloat(tempRate) || exchangeRate);
                                        // const numericValueExchangeRate = parseFloat(tempRate);
                                        // if (!isNaN(numericValueExchangeRate) && numericValueExchangeRate >= 0) {
                                        //     setExchangeRate(numericValueExchangeRate);
                                        // } else {
                                        //     setExchangeRate(exchangeRate);
                                        // }
                                        setModalVisible(false);
                                    }}>
                                    <Text style={[styles.buttonTextStyle, {color: colors.white}]}>{t('edit')}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    containerConvert: {
        paddingHorizontal: 20,
        flexGrow: 1
    },
    rateText: {
        color: colors.white,
        fontWeight: 'semibold',
        textAlign: "center",
        fontFamily: 'Montserrat',
        fontSize: 16,
        marginBottom: 10
    },
    card: {
        backgroundColor: colors.cardBackground,
        padding: 10,
        borderRadius: 10,
        marginVertical: 20,
    },
    containerHeaderExchange: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
        justifyContent: 'space-between'
    },
    label: {
        color: colors.white,
        fontWeight: "semibold",
        fontFamily: 'Montserrat',
        fontSize: 18,
    },
    label2: {
        color: colors.white,
        fontWeight: "medium",
        fontFamily: 'Montserrat',
        fontSize: 10,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        //backgroundColor: "#293A72",
        paddingVertical: 10,
        borderRadius: 8,
    },
    picker: {
        flex: 1,
        color: colors.white,
        marginRight: 0, // Réduit l'espace à droite
        paddingRight: 0, // Supprime le padding interne
    },
    input: {
        color: "white",
        fontSize: 16,
        marginLeft: 10,
        flex: 1,
        //backgroundColor: colors.red,
        alignItems: 'flex-end'
    },
    convertedAmount: {
        flex: 0.5,
        color: colors.white,
        fontSize: 16,
        marginLeft: 10
    },
    swapButton: {
        alignItems: "center",
        marginVertical: 10,
        backgroundColor: colors.primary,
        borderRadius: 30,
        padding: 8
    },
    exchangeRateContainer: {
        justifyContent: "space-between",
        flexDirection: "row",
        backgroundColor: colors.cardBackground,
        borderRadius: 8,
        padding: 20,
    },
    exchangeRateContainerCard1: {
        flexDirection: "column",
    },
    exchangeRateContainerCard2: {
        flexDirection: "column",
    },
    rateBox: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: 'space-evenly',
        backgroundColor: colors.white,
        paddingVertical: 5,
        marginLeft: 30,
        paddingHorizontal: 20,
        borderRadius: 5,
    },
    editIcon: {
        width: 16,
        height: 16,
        marginRight: 10
    },
    rateTextValue: {
        color: "black",
        fontSize: 16
    },
    infoText: {
        color: colors.white,
        textAlign: "left",
        marginBottom: 10,
        fontSize: 10,
        fontWeight: "medium",
        fontFamily: 'Montserrat',
    },
    fee: {
        fontSize: 16,
        fontWeight: "semibold",
        fontFamily: 'Montserrat',
        color: colors.white
    },
    modalContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)"
    },
    modalContent: {
        backgroundColor: colors.white,
        padding: 20,
        borderRadius: 10,
        width: "80%"
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: "bold",
        fontFamily: 'Montserrat',
        marginBottom: 10
    },
    modalInput: {
        borderBottomWidth: 1,
        marginBottom: 10,
        fontSize: 26,
        fontFamily: 'Montserrat',
        textAlign: "center"
    },
    modalButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20,
    },
    text: {
        color: colors.white,
        fontSize: 20,
        fontWeight: "semibold",
        fontFamily: 'Montserrat',
    },
    containerIHave: {
        //backgroundColor: colors.red,
    },
    containerIWant: {},
    flag: {
        width: 32, // Augmentation de la taille
        height: 32,
        borderRadius: 16, // Rend le drapeau circulaire
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: colors.white,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    txtAmountConvert: {
        flex: 1.4,
        alignItems: "flex-end",
        flexDirection: 'row',
        justifyContent: 'flex-end'
    },
    buttonContainer: {
        backgroundColor: colors.primary,
        paddingVertical: 12,
        borderRadius: 15,
        width: '45%',
        alignItems: 'center'
    },
    buttonTextStyle: {
        color: colors.red2,
        fontSize: 20,
        fontWeight: 'semibold',
        fontFamily: 'Montserrat'
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default HomeScreen;
