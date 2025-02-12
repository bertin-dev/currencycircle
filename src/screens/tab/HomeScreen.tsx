import React, { useState } from "react";
import {View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, Button, Image, ScrollView} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../../hooks/useCustomFonts";
import HeaderWithMenuButtonComponent from "../../components/HeaderWithMenuButtonComponent";
import colors from "../../styles/colors";

const currencies = [
    { code: "USD", flag: "🇺🇸", rate: 660 },
    { code: "XAF", flag: "🇨🇲", rate: 1 },
];

const HomeScreen = () => {
    const [fromCurrency, setFromCurrency] = useState(currencies[0]);
    const [toCurrency, setToCurrency] = useState(currencies[1]);
    const [amount, setAmount] = useState("1200");
    const [exchangeRate, setExchangeRate] = useState(660);
    const [modalVisible, setModalVisible] = useState(false);
    const [tempRate, setTempRate] = useState(exchangeRate.toString());
    const convertedAmount = (parseFloat(amount) * exchangeRate).toLocaleString();
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();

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
                        1 {fromCurrency.code} = {exchangeRate} {toCurrency.code}
                    </Text>

                    <View style={styles.containerIHave}>
                        <Text style={styles.label}>{t('i_have')}</Text>
                        <View style={styles.inputContainer}>
                            <Image source={require('../../../assets/images/usd.png')} style={styles.flag} />
                            <Picker
                                selectedValue={fromCurrency.code}
                                style={styles.picker}
                                onValueChange={(itemValue) => {
                                    const selected = currencies.find((c) => c.code === itemValue);
                                    if (selected) setFromCurrency(selected);
                                }}>
                                {currencies.map((currency) => (
                                    <Picker.Item key={currency.code} label={`${currency.code}`} value={currency.code} />
                                ))}
                            </Picker>
                            {/*<TextInput
                                style={styles.input}
                                keyboardType="numeric"
                                value={amount}
                                onChangeText={(text) => setAmount(text.replace(/[^0-9]/g, ""))} />*/}
                            <TouchableOpacity style={styles.rateBox} onPress={() => setModalVisible(true)}>
                                <Image style={styles.editIcon} source={require('../../../assets/images/edit-icon2.png')}/>
                                <Text style={styles.rateTextValue}>{exchangeRate}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.dividerContainer}>
                        <View style={styles.divider} />
                        <TouchableOpacity style={styles.swapButton}>
                            <Ionicons name="swap-vertical" size={20} color={colors.white} />
                        </TouchableOpacity>
                        <View style={styles.divider} />
                    </View>


                    <View style={styles.containerIWant}>
                        <Text style={styles.label}>{t('i_want')}</Text>
                        <View style={styles.inputContainer}>
                            <Image source={require('../../../assets/images/xaf.png')} style={styles.flag} />
                            <Picker
                                selectedValue={toCurrency.code}
                                style={styles.picker}
                                onValueChange={(itemValue) => {
                                    const selected = currencies.find((c) => c.code === itemValue);
                                    if (selected) setToCurrency(selected);
                                }}>
                                {currencies.map((currency) => (
                                    <Picker.Item key={currency.code} label={`${currency.code}`} value={currency.code} />
                                ))}
                            </Picker>
                            <Text style={styles.convertedAmount}>{convertedAmount}</Text>
                        </View>
                    </View>

                </View>




                <View style={styles.containerHeaderExchange}>
                    <Text style={styles.label}>My exchange rate</Text>
                    <Text style={styles.label2}>(You can change this rate)</Text>
                </View>

                <View style={styles.exchangeRateContainer}>
                    <View style={styles.exchangeRateContainerCard1}>
                        <Text style={[styles.text, {paddingBottom: 15}]}>USD</Text>
                        <Text style={[styles.text, {textAlign: 'center'}]}>1</Text>
                    </View>

                    <View style={styles.exchangeRateContainerCard2}>
                        <Text style={[styles.text, {paddingBottom: 15, textAlign: 'center'}]}>XAF</Text>
                        <TouchableOpacity style={styles.rateBox} onPress={() => setModalVisible(true)}>
                            <Image style={styles.editIcon} source={require('../../../assets/images/edit-icon2.png')}/>
                            <Text style={styles.rateTextValue}>{exchangeRate}</Text>
                        </TouchableOpacity>
                    </View>

                </View>

                <Text style={styles.infoText}>
                    Reference rate only, from www.xe.com
                </Text>
                <Text style={{fontSize: 16, fontWeight: "semibold", fontFamily: 'Montserrat', color: colors.white}}>$0 match fee </Text>
                <Text style={[styles.infoText, {fontSize: 12}]}>
                    <Text style={{fontWeight: 'bold'}}>(0.5% of the value of the transaction)</Text> will be required when you
                    match with a buyer. CurrencyCircle will unlock your counterparty's profile and chat function.
                </Text>

                <Modal visible={modalVisible} transparent animationType="slide">
                    <View style={styles.modalContainer}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>Edit Exchange Rate</Text>
                            <TextInput
                                style={styles.modalInput}
                                keyboardType="numeric"
                                value={tempRate}
                                onChangeText={setTempRate}
                            />
                            <View style={styles.modalButtons}>
                                <Button title="Cancel" onPress={() => setModalVisible(false)} color="red" />
                                <Button title="Save" onPress={() => {
                                    setExchangeRate(parseFloat(tempRate) || exchangeRate);
                                    setModalVisible(false);
                                }} />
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
        backgroundColor: colors.background2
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
    card: { backgroundColor: "#1D2C5E", padding: 10, borderRadius: 10, marginVertical: 20, },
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
    },
    input: {
        color: "white",
        fontSize: 16,
        marginLeft: 10,
        flex: 1,
        //backgroundColor: colors.red,
        alignItems: 'flex-end'
    },
    convertedAmount: { color: "white", fontSize: 16, marginLeft: 10 },
    swapButton: {
        alignItems: "center",
        marginVertical: 10 ,
        backgroundColor: colors.primary,
        borderRadius: 16,
        padding: 4
    },
    exchangeRateContainer: {
        justifyContent: "space-between",
        flexDirection: "row",
        backgroundColor: "#293A72",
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
        justifyContent: 'space-between',
        backgroundColor: colors.white,
        paddingVertical: 5,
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
    modalContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0, 0, 0, 0.5)" },
    modalContent: { backgroundColor: "white", padding: 20, borderRadius: 10, width: "80%" },
    modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
    modalInput: { borderBottomWidth: 1, marginBottom: 10, fontSize: 16, textAlign: "center" },
    modalButtons: { flexDirection: "row", justifyContent: "space-between" },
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
        marginVertical: 15,
    },
});

export default HomeScreen;
