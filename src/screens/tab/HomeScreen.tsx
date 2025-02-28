import React, {useEffect, useState} from "react";
import {View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, Button, Image, ScrollView} from "react-native";
import {Picker} from "@react-native-picker/picker";
import {Ionicons} from "@expo/vector-icons";
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../../hooks/useCustomFonts";
import HeaderWithMenuButtonComponent from "../../components/HeaderWithMenuButtonComponent";
import colors from "../../styles/colors";
import {Currency} from "../../models/currency";
import CountryFlag from "react-native-country-flag";
import {useAuthContext} from "../../store/AuthContext";
import Toast from "react-native-toast-message";
import {Convert} from "../../models/convertModel";


const HomeScreen = () => {
    const {getConvertCurrency, isLoadingConvertCurrency, userInfo} = useAuthContext();
    const currencies: Record<string, number> = {
        "AED": 0.2722940776,
        "AFN": 0.014648439,
        "ALL": 0.0109917904,
        "AMD": 0.002582407,
        "ANG": 0.555865394,
        "AOA": 0.0010891381,
        "ARS": 0.0010058351,
        "AUD": 0.6669177684,
        "AWG": 0.5586592179,
        "AZN": 0.5882445953,
        "BAM": 0.5514970297,
        "BBD": 0.5,
        "BDT": 0.0083701444,
        "BGN": 0.5514970297,
        "BHD": 2.6595744681,
        "BIF": 0.0003417659,
        "BMD": 1,
        "BND": 0.7564148527,
        "BOB": 0.1442973547,
        "BRL": 0.1755978929,
        "BSD": 1,
        "BTC": 75614.3667296786,
        "BTN": 0.0118609664,
        "BWP": 0.0750453539,
        "BYN": 0.3058078495,
        "BYR": 0.0000305808,
        "BZD": 0.4950242297,
        "CAD": 0.7207765098,
        "CDF": 0.000349464,
        "CHF": 1.1455347914,
        "CLP": 0.0010522354,
        "CNH": 0.1398040577,
        "CNY": 0.1400069797,
        "COP": 0.0002299059,
        "CRC": 0.0019575481,
        "CUC": 1,
        "CUP": 0.0416811788,
        "CVE": 0.0097817578,
        "CZK": 0.042695372,
        "DJF": 0.0056151071,
        "DKK": 0.1446159516,
        "DOP": 0.0165853895,
        "DZD": 0.0074919681,
        "EEK": 0.0689371287,
        "EGP": 0.0202949949,
        "ERN": 0.0666666667,
        "ETB": 0.0081259254,
        "EUR": 1.0786344355,
        "FJD": 0.4466220475,
        "FKP": 1.2984354373,
        "GBP": 1.2984354373,
        "GEL": 0.3663031219,
        "GGP": 1.2984354373,
        "GHS": 0.0609716307,
        "GIP": 1.2984354373,
        "GMD": 0.0139837267,
        "GNF": 0.0001159583,
        "GTQ": 0.1294829689,
        "GYD": 0.0047909163,
        "HKD": 0.1286655927,
        "HNL": 0.0396339751,
        "HRK": 0.1431593915,
        "HTG": 0.0076035154,
        "HUF": 0.0026654308,
        "IDR": 0.0000641209,
        "ILS": 0.2686059306,
        "IMP": 1.2984354373,
        "INR": 0.0118609664,
        "IQD": 0.0007637355,
        "IRR": 0.0000237755,
        "ISK": 0.0072728987,
        "JEP": 1.2984354373,
        "JMD": 0.0063206955,
        "JOD": 1.4104372355,
        "JPY": 0.0065269009,
        "KES": 0.0077522636,
        "KGS": 0.0116007184,
        "KHR": 0.0002470792,
        "KMF": 0.0021924901,
        "KPW": 0.0011112237,
        "KRW": 0.0007216219,
        "KWD": 3.2611551251,
        "KYD": 1.2106476942,
        "KZT": 0.0020350185,
        "LAK": 0.000045651,
        "LBP": 0.0000111304,
        "LKR": 0.0034187011,
        "LRD": 0.0052598648,
        "LSL": 0.0576750848,
        "LTL": 0.3123941252,
        "LVL": 1.5347672675,
        "LYD": 0.2061880323,
        "MAD": 0.1013527528,
        "MDL": 0.0557822239,
        "MGA": 0.0002164214,
        "MKD": 0.017548583,
        "MMK": 0.0004764498,
        "MNT": 0.0002927417,
        "MOP": 0.1249180511,
        "MRU": 0.0251463793,
        "MUR": 0.0215293889,
        "MVR": 0.0648195421,
        "MWK": 0.0005760138,
        "MXN": 0.0503805102,
        "MYR": 0.2270745016,
        "MZN": 0.015647858,
        "NAD": 0.0576750848,
        "NGN": 0.0005954483,
        "NIO": 0.0271821416,
        "NOK": 0.0920777415,
        "NPR": 0.0074096308,
        "NTD": 0.0337206,
        "NZD": 0.6018553117,
        "OMR": 2.5973330233,
        "PAB": 1,
        "PEN": 0.265994189,
        "PGK": 0.2500760009,
        "PHP": 0.0171525848,
        "PKR": 0.0035983863,
        "PLN": 0.2499922498,
        "PYG": 0.0001288982,
        "QAR": 0.2747252747,
        "RON": 0.216735521,
        "RSD": 0.0092196869,
        "RUB": 0.0102453993,
        "RWF": 0.0007323356,
        "SAR": 0.2666666667,
        "SBD": 0.1190555681,
        "SCR": 0.0710008262,
        "SDG": 0.0016624803,
        "SEK": 0.0933454029,
        "SGD": 0.7564148527,
        "SHP": 1.2984354373,
        "SKK": 0.0358041039,
        "SLE": 0.0441534016,
        "SLL": 0.0000440506,
        "SOS": 0.0017546493,
        "SPL": 6.000000024,
        "SRD": 0.0286088633,
        "STN": 0.0436938303,
        "SVC": 0.1142857143,
        "SYP": 0.0000764048,
        "SZL": 0.0576750848,
        "THB": 0.0293413508,
        "TJS": 0.0941022469,
        "TMT": 0.2849976903,
        "TND": 0.3213252924,
        "TOP": 0.4196474101,
        "TRY": 0.0291745772,
        "TTD": 0.1473388545,
        "TVD": 0.6669177684,
        "TWD": 0.0310631234,
        "TZS": 0.0003724064,
        "UAH": 0.0241950789,
        "UGX": 0.000272515,
        "USD": 1,
        "UYU": 0.0239338717,
        "UZS": 0.0000780372,
        "VED": 0.0228689428,
        "VEF": 2.77168e-7,
        "VES": 0.0228689428,
        "VND": 0.0000394154,
        "VUV": 0.0082819621,
        "WST": 0.3611289467,
        "XAF": 0.0016443676,
        "XCD": 0.3695685925,
        "XDR": 1.3291497477,
        "XOF": 0.0016443676,
        "XPF": 0.0090389566,
        "YER": 0.0039980749,
        "ZAR": 0.0576750848,
        "ZMW": 0.0368487356,
        "ZWD": 0.00276319,
        "ZWL": 0.0000147856
    };
    const currencyKeys = Object.keys(currencies);
    const [fromCurrency, setFromCurrency] = useState(userInfo?.currency ?? currencyKeys[164]); // Ex: "USD"
    const [toCurrency, setToCurrency] = useState(currencyKeys[155]);
    const [amount, setAmount] = useState("0");
    const [exchangeRate, setExchangeRate] = useState(currencies[fromCurrency] / currencies[toCurrency]);
    const [modalVisible, setModalVisible] = useState(false);
    const [tempRate, setTempRate] = useState(exchangeRate.toString());
    const [tempAmount, setTempAmount] = useState(amount.toString());
    const [modalAmountVisible, setModalAmountVisible] = useState(false);
    const convertedAmount = (parseFloat(amount) * exchangeRate).toLocaleString();
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();

    useEffect(() => {
        setExchangeRate(currencies[fromCurrency] / currencies[toCurrency]);
        // handleConvert({
        //         "from": fromCurrency,
        //         "to": fromCurrency
        //     });
    }, [fromCurrency, toCurrency]);

    if (!fontsLoaded) {
        return null;
    }

    const handleConvert = async (convert: Convert) => {
        try {
            //setLoading(true);
            const response = await getConvertCurrency(convert);
            if (response.success) {
                Toast.show({
                    type: 'success',
                    text1: t('success'),
                    text2: response.message,
                    autoHide: true,
                    visibilityTime: 4000,
                    position: 'top',
                });
            } else {
                Toast.show({
                    type: 'error',
                    text1: t('error'),
                    text2: response.message,
                    autoHide: true,
                    visibilityTime: 4000,
                    position: 'top',
                });
            }
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: t('error'),
                text2: error.message,
                autoHide: true,
                visibilityTime: 4000,
                position: 'top',
            });
        } finally {
            //isLoadingConvertCurrency(false);
        }
    };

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
                            <Picker
                                selectedValue={fromCurrency}
                                style={styles.picker}
                                dropdownIconColor={colors.white}
                                onValueChange={(itemValue) => setFromCurrency(itemValue)}>
                                {currencyKeys.map((currency) => (
                                    <Picker.Item key={currency} label={currency} value={currency}/>
                                ))}
                            </Picker>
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
                        <TouchableOpacity style={styles.swapButton}>
                            <Ionicons name="swap-vertical" size={20} color={colors.white}/>
                        </TouchableOpacity>
                        <View style={styles.divider}/>
                    </View>


                    <View style={styles.containerIWant}>
                        <Text style={styles.label}>{t('i_want')}</Text>
                        <View style={styles.inputContainer}>
                            <CountryFlag isoCode={toCurrency.slice(0, 2)} size={20} style={styles.flag}/>
                            <Picker
                                selectedValue={toCurrency}
                                style={styles.picker}
                                dropdownIconColor={colors.white}
                                onValueChange={(itemValue) => setToCurrency(itemValue)}>
                                {currencyKeys.map((currency) => (
                                    <Picker.Item key={currency} label={currency} value={currency}/>
                                ))}
                            </Picker>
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
                            <Text style={styles.rateTextValue}>{tempRate.slice(0, 7)}</Text>
                        </TouchableOpacity>
                    </View>

                </View>

                <Text style={styles.infoText}>{t('reference_rate_only')}</Text>
                <Text style={{fontSize: 16, fontWeight: "semibold", fontFamily: 'Montserrat', color: colors.white}}>$0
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
    }
});

export default HomeScreen;
