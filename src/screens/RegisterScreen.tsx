import React, {useState} from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    ImageBackground,
    Image,
    Platform, Dimensions, LogBox
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {MaterialCommunityIcons} from '@expo/vector-icons';
import colors from "../styles/colors";
import CountryPicker from 'react-native-country-picker-modal';
import {CountryCode, Country} from 'react-native-country-picker-modal';
import {User} from "../models/userModel";
import {useCustomFonts} from "../hooks/useCustomFonts";
import {useTranslation} from "react-i18next";
import {isOver18} from "../utils/validateIsOver18";
import DateTimePicker from "@react-native-community/datetimepicker";
import {getMaxDate} from "../utils/getMaxDate";
import {validateEmail} from "../utils/validateEmail";
import {validateUsername} from "../utils/validateUsername";
import {validatePassword} from "../utils/validatePassword";
import {validatePhoneNumber} from "../utils/validatePhone";
import {validateFullName} from "../utils/validateFullName";
import {height, width} from "../utils/dimensions";
import CustomButtonComponent from "../components/CustomButtonComponent";
import SocialButtonComponent from "../components/SocialButtonComponent";
import LogoComponent from "../components/LogoComponent";
import DividerWithTextComponent from "../components/DividerWithTextComponent";
import TextFooterComponent from "../components/TextFooterComponent";

const RegisterScreen: React.FC<{ navigation: any }> = ({navigation}) => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    //const [gender, setGender] = useState('Mr');
    const [user, setUser] = useState<User>({
        gender: '',
        fullName: '',
        email: '',
        username: '',
        country: '',
        phoneNumber: '',
        password: '',
        dateOfBirth: ''
    });
    type FormErrors = {
        gender?: string | null;
        fullName?: string | null;
        email?: string | null;
        username?: string | null;
        country?: string | null;
        phoneNumber?: string | null;
        password?: string | null;
        dateOfBirth?: string | null;
    };
    const [errors, setErrors] = useState<FormErrors>({} as FormErrors);

    const [showPicker, setShowPicker] = useState(false);
    const [countryCode, setCountryCode] = useState<CountryCode>('GB');
    const [country, setCountry] = useState<Country | null>(null);
    const [visible, setVisible] = useState(false);
    LogBox.ignoreLogs([
        'Support for defaultProps will be removed',
    ]);
    const handleDateChange = (event: any, selectedDate: Date | undefined) => {
        const currentDate = selectedDate || new Date();
        setShowPicker(false);
        const dateOfBirth = currentDate.toISOString().split('T')[0];
        if (isOver18(dateOfBirth)) {
            setUser({...user, dateOfBirth});
            setErrors((prevErrors) => ({...prevErrors, dateOfBirth: undefined}));
        } else {
            setErrors((prevErrors) => ({...prevErrors, dateOfBirth: t('atLeast18')}));
        }
    };

    const handleInputChange = (field: keyof FormErrors, value: string) => {
        let errorMessage: string | null;
        switch (field) {
            case 'fullName':
                errorMessage = validateFullName(value);
                break;
            case 'email':
                errorMessage = validateEmail(value);
                break;
            case 'username':
                errorMessage = validateUsername(value);
                break;
            case 'phoneNumber':
                errorMessage = validatePhoneNumber(value);
                break;
            case 'password':
                errorMessage = validatePassword(value);
                break;
            default:
                break;
        }

        // Mettre à jour les erreurs
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: errorMessage,
        }));

        // Mettre à jour l'état de l'utilisateur
        setUser((prevUser) => ({
            ...prevUser,
            [field]: value,
        }));
    };

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        // Valider chaque champ
        newErrors.fullName = validateFullName(user.fullName!);
        newErrors.email = validateEmail(user.email!);
        newErrors.username = validateUsername(user.username!);
        newErrors.phoneNumber = validatePhoneNumber(user.phoneNumber!);
        newErrors.password = validatePassword(user.password!);
        //newErrors.dateOfBirth = handleDateChange(user.dateOfBirth!);

        // Mettre à jour l'état des erreurs
        setErrors(newErrors);

        // Vérifier s'il y a des erreurs
        const hasErrors = Object.values(newErrors).some((error) => error !== undefined);
        return !hasErrors; // Retourne true si le formulaire est valide, sinon false
    };

    const handleSubmit = () => {
        const isFormValid = validateForm(); // Valider le formulaire
        if (!isFormValid) {
            const errorMessages = Object.values(errors).filter((error) => error !== undefined);
            alert(`Please fix the following errors:\n\n${errorMessages.join('\n')}`);
            return;
        }
        console.log(user);
        navigation.navigate("PersonalInformation", {user});
    };

    if (!fontsLoaded) {
        return null;
    }

    return (
        <ImageBackground source={require('../../assets/images/bg.png')} style={styles.background}>
            <ImageBackground source={require('../../assets/images/bg-register.png')} style={styles.background}>
                <ScrollView contentContainerStyle={styles.container}>
                    <View style={styles.innerContainer}>
                        {/* Partie supérieure (Logo) */}
                        <LogoComponent/>
                        {/* Partie inférieure (Formulaire + Boutons) */}
                        <View style={styles.formContainer}>
                            <View style={styles.containerTitle}>
                                <Text style={styles.title}>{t('create_new_account')}</Text>
                            </View>

                            {/*full name*/}
                            <View style={[styles.inputContainerRowRight, {marginTop: 0}]}>
                                <TextInput
                                    placeholder={t('fullName')}
                                    value={user.fullName}
                                    onChangeText={(value) => handleInputChange('fullName', value)}
                                    style={styles.inputRow}/>
                                <View style={styles.iconWrapperPicker}>
                                    <Picker
                                        selectedValue={user.fullName}
                                        onValueChange={(itemValue) => handleInputChange('gender', itemValue)}
                                        style={styles.picker}>
                                        <Picker.Item label="Mr" value="Mr"/>
                                        <Picker.Item label="Mrs" value="Mrs"/>
                                        <Picker.Item label="Ms" value="Ms"/>
                                    </Picker>
                                </View>
                            </View>
                            {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}

                            {/*email*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('email_address')}
                                    value={user.email}
                                    onChangeText={(value) => handleInputChange('email', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="email" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

                            {/*userName*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('username')}
                                    value={user.username}
                                    onChangeText={(value) => handleInputChange('username', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="account" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

                            {/*country*/}
                            <TouchableOpacity style={styles.inputContainerRowLeft} onPress={() => setVisible(true)}>
                                <View style={styles.flagWrapper}>
                                    <CountryPicker
                                        countryCode={countryCode}
                                        withFlag
                                        //withCountryNameButton
                                        withAlphaFilter
                                        withCallingCode
                                        withModal
                                        onSelect={(country) => {
                                            setCountryCode(country.cca2);
                                            setCountry(country);
                                        }}
                                        visible={visible}
                                        onClose={() => setVisible(false)}
                                    />
                                </View>
                                <Text
                                    style={styles.input}>{typeof country?.name === 'string' ? country.name : 'Select Country'}</Text>
                            </TouchableOpacity>

                            {/*country code + phone number*/}
                            <View style={styles.inputContainerRowLeft}>
                                <View style={styles.flagWrapper}>
                                    <CountryPicker
                                        countryCode={countryCode}
                                        withFlag
                                        withCallingCode
                                        withAlphaFilter
                                        withCallingCodeButton
                                        withModal
                                        onSelect={(country) => {
                                            setCountryCode(country.cca2);
                                            setCountry(country);
                                        }}
                                    />
                                </View>
                                <TextInput
                                    style={styles.input}
                                    placeholder="71234567890"
                                    placeholderTextColor="#ccc"
                                    keyboardType="phone-pad"
                                />
                            </View>
                            {errors.phoneNumber && <Text style={styles.errorText}>{errors.phoneNumber}</Text>}

                            {/*password*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('password')}
                                    value={user.password}
                                    onChangeText={(value) => handleInputChange('password', value)}
                                    secureTextEntry
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="lock" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

                            {/*date of birth*/}
                            <View style={[styles.inputContainerRowRight, {marginBottom: 15}]}>
                                <TextInput
                                    style={styles.inputRow}
                                    placeholder="DD-MM-YYYY"
                                    value={user.dateOfBirth}
                                    onFocus={() => setShowPicker(true)}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="calendar" size={20} color={colors.white}/>
                                </View>
                                {showPicker && (
                                    <DateTimePicker
                                        value={user.dateOfBirth ? new Date(user.dateOfBirth) : new Date()}
                                        mode="date"
                                        display="default"
                                        onChange={handleDateChange}
                                        maximumDate={getMaxDate()} // Désactiver les dates inférieures à 18 ans
                                    />
                                )}
                            </View>
                            {errors.dateOfBirth && <Text style={styles.errorText}>{errors.dateOfBirth}</Text>}

                            {/*submit button*/}
                            <CustomButtonComponent title={t('create_an_account')}
                                                   onPress={() => handleSubmit()}/>

                            {/*divider*/}
                            <DividerWithTextComponent title={t('or_register_using')}/>

                            {/*social media*/}
                            <View style={styles.socialButtonsContainer}>
                                <SocialButtonComponent
                                    icon={require("../../assets/images/icon-facebook.png")}
                                    text={t("facebook")}
                                    onPress={() => console.log("Facebook")}
                                    styleWidth={{width: 18}}
                                />
                                <SocialButtonComponent
                                    icon={require("../../assets/images/icon-google.png")}
                                    text={t("google")}
                                    onPress={() => console.log("Google")}
                                />
                            </View>

                            <TextFooterComponent title={t('existing_member')}
                                                 titleWithLink={t('signIn')}
                                                 onPressButton={() => navigation.navigate("Login")}/>

                        </View>
                    </View>
                </ScrollView>
            </ImageBackground>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingHorizontal: width * 0.05,
        paddingVertical: height * 0.02,
        justifyContent: 'center',
        alignItems: "center",
    },
    innerContainer: {
        flex: 1,
        justifyContent: 'space-between', // Sépare le logo et le formulaire en deux moitiés
        alignItems: 'center',
        width: '100%',
    },

    formContainer: {
        flex: 1, // 50% de l'écran
        width: '100%',
        paddingBottom: Platform.OS === "ios" ? height * 0.05 : height * 0.02, // Gestion des différences entre iOS & Android
    },
    background: {
        flex: 1,
        resizeMode: "cover",
        ...StyleSheet.absoluteFillObject,
    },
    containerTitle: {
        paddingVertical: 20
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        color: colors.white,
        fontFamily: 'Montserrat',
    },
    inputContainerRowRight: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        borderRadius: 8,
        marginTop: 15,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    inputRow: {
        flex: 1,
        height: height * 0.06,
        paddingHorizontal: 10,
        backgroundColor: colors.white,
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,
    },
    iconWrapperRight: {
        width: 44,
        height: 44,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        margin: 2
    },
    socialButtonsContainer: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        width: "100%",
        marginTop: height * 0.02,
    },
    input: {
        flex: 1,
        padding: 10,
        borderRadius: 8,
        backgroundColor: colors.white,
    },
    forgotPassword: {
        marginVertical: 8,
        color: colors.white,
        fontSize: 13,
        textDecorationLine: "underline",
        fontWeight: "regular",
        fontFamily: 'Montserrat',
    },
    iconWrapperPicker: {
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        margin: 2
    },
    picker: {
        width: 105,
        height: 49,
        color: colors.white,
    },
    inputContainerWithPicker: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        backgroundColor: colors.white,
        marginVertical: 20,
    },
    inputWithPicker: {
        flex: 1,
        height: 50,
        paddingHorizontal: 10,
        backgroundColor: colors.white,
    },
    countryPicker: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,
    },
    inputContainerRowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ccc',
        marginTop: 15,
    },
    flagWrapper: {
        backgroundColor: colors.primary,
        borderRadius: 8,
        margin: 5,
        padding: 5,
    },
    errorText: {
        color: colors.red,
        fontSize: 10,
        marginTop: 4,
    },
});

export default RegisterScreen;
