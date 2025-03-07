import React, {useState} from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    ImageBackground,
    Platform, LogBox
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {MaterialCommunityIcons} from '@expo/vector-icons';
import colors from "../styles/colors";
import CountryPicker, { CountryCode, Country} from 'react-native-country-picker-modal';
import {User} from "../models/userModel";
import {useCustomFonts} from "../hooks/useCustomFonts";
import {useTranslation} from "react-i18next";
import {isOver10} from "../utils/validateIsOver10";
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
import {useAuthContext} from "../store/AuthContext";
import Toast from "react-native-toast-message";

const RegisterScreen: React.FC<{ navigation: any }> = ({navigation}) => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const { googleAuth, facebookAuth } = useAuthContext();
    const [user, setUser] = useState<User>({
        title: 'Mr',
        name: '',
        email: '',
        userName: '',
        country: '',
        countryCode: '',
        phoneNumber: '',
        password: '',
        dob: ''
    });
    type FormErrors = {
        title?: string | null;
        name?: string | null;
        email?: string | null;
        userName?: string | null;
        country?: string | null;
        phoneNumber?: string | null;
        password?: string | null;
        dob?: string | null;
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
        const dob = currentDate.toISOString().split('T')[0];
        if (isOver10(dob)) {
            setUser({...user, dob});
            setErrors((prevErrors) => ({...prevErrors, dob: undefined}));
        } else {
            setErrors((prevErrors) => ({...prevErrors, dob: t('atLeast10')}));
        }
    };


    const handleInputChange = (field: keyof FormErrors, value: string) => {
        let errorMessage: string | null;
        switch (field) {
            case 'name':
                errorMessage = validateFullName(value) != null ? t(validateFullName(value)) : validateFullName(value);
                break;
            case 'email':
                errorMessage = validateEmail(value) != null ? t(validateEmail(value)) : validateEmail(value);
                break;
            case 'userName':
                errorMessage = validateUsername(value) != null ? t(validateUsername(value)) : validateUsername(value);
                break;
            case 'phoneNumber':
                errorMessage = validatePhoneNumber(value) != null ? t(validatePhoneNumber(value)) : validatePhoneNumber(value);
                break;
            case 'password':
                errorMessage = validatePassword(value) != null ? t(validatePassword(value)) : validatePassword(value);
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
        newErrors.name = validateFullName(user.name!);
        newErrors.email = validateEmail(user.email!);
        newErrors.userName = validateUsername(user.userName!);
        newErrors.phoneNumber = validatePhoneNumber(user.phoneNumber!);
        newErrors.password = validatePassword(user.password!);
        // Mettre à jour l'état des erreurs
        setErrors(newErrors);
        // Vérifier s'il y a des erreurs
        const hasErrors = Object.values(newErrors).some((error) => error !== null);
        return !hasErrors; // Retourne true si le formulaire est valide, sinon false
    };

    const handleSubmit = () => {
        const isFormValid = validateForm(); // Valider le formulaire
        if (!isFormValid) {
            const errorMessages = Object.values(errors).filter((error) => error !== null);
            alert(`${t('please_fix_the_following_errors')}:\n\n${errorMessages.join('\n')}`);
            return;
        }
        if(!user.dob) {
            alert(`${t('please_fix_the_following_errors')}:\n\n${t('birthDateRequired')}`);
            return;
        }
        if(!isOver10(user.dob!)) {
            alert(`${t('please_fix_the_following_errors')}:\n\n${t('atLeast10')}`);
            return;
        }

        if(typeof country?.name === 'string') {
            user.country =  country.name;
        }

        if(!user.country) {
            alert(`${t('please_fix_the_following_errors')}:\n\n${t('countryRequired')}`);
            return;
        }

        console.log(user);
        navigation.navigate("PersonalInformation", {user});
    };

    const handleGoogleSubmit = async () => {
        try {
            googleAuth();
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: t('error'),
                text2: error.message,
                autoHide: true,
                visibilityTime: 4000,
                position: 'top',
            });
        }
    };

    /*const handleFacebookSubmit = async () => {
        try {
            facebookAuth();
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: t('error'),
                text2: error.message,
                autoHide: true,
                visibilityTime: 4000,
                position: 'top',
            });
        }
    };*/

    if (!fontsLoaded) {
        return null;
    }

    return (
        <ImageBackground source={require('../../assets/images/bg.png')}
                         style={[styles.background, { width, height }]}
                         resizeMode="cover">
            <ImageBackground source={require('../../assets/images/bg-register.png')}
                             style={[styles.background, { width, height }]}
                             resizeMode="cover">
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
                                    value={user.name}
                                    onChangeText={(value) => handleInputChange('name', value)}
                                    style={styles.inputRow}/>
                                <View style={styles.iconWrapperPicker}>
                                    <Picker
                                        selectedValue={user.title}
                                        dropdownIconColor={colors.white}
                                        onValueChange={(itemValue) => handleInputChange('title', itemValue)}
                                        style={styles.picker}>
                                        <Picker.Item label="Mr" value="Mr"/>
                                        <Picker.Item label="Mrs" value="Mrs"/>
                                        <Picker.Item label="Ms" value="Ms"/>
                                    </Picker>
                                </View>
                            </View>
                            {errors.name && <Text style={styles.errorText}>{t(errors.name)}</Text>}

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
                            {errors.email && <Text style={styles.errorText}>{t(errors.email)}</Text>}

                            {/*userName*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('username')}
                                    value={user.userName}
                                    onChangeText={(value) => handleInputChange('userName', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="account" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.userName && <Text style={styles.errorText}>{t(errors.userName)}</Text>}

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
                                            user.countryCode = `+${country.callingCode}`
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
                                            user.countryCode = `+${country.callingCode}`
                                            setCountryCode(country.cca2);
                                            setCountry(country);
                                        }}
                                    />
                                </View>
                                <TextInput
                                    style={styles.input}
                                    placeholder="71234567890"
                                    placeholderTextColor="#ccc"
                                    value={user.phoneNumber}
                                    onChangeText={(value) => handleInputChange('phoneNumber', value)}
                                    keyboardType="phone-pad"
                                />
                            </View>
                            {errors.phoneNumber && <Text style={styles.errorText}>{t(errors.phoneNumber)}</Text>}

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
                            {errors.password && <Text style={styles.errorText}>{t(errors.password)}</Text>}

                            {/*date of birth*/}
                            <View style={[styles.inputContainerRowRight, {marginBottom: 15}]}>
                                <TextInput
                                    style={styles.inputRow}
                                    placeholder="DD-MM-YYYY"
                                    value={user.dob}
                                    onFocus={() => setShowPicker(true)}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="calendar" size={20} color={colors.white}/>
                                </View>
                                {showPicker && (
                                    <DateTimePicker
                                        value={user.dob ? new Date(user.dob) : new Date()}
                                        mode="date"
                                        display="default"
                                        onChange={handleDateChange}
                                        maximumDate={getMaxDate()} // Désactiver les dates inférieures à 18 ans
                                    />
                                )}
                            </View>
                            {errors.dob && <Text style={styles.errorText}>{t(errors.dob)}</Text>}

                            {/*submit button*/}
                            <CustomButtonComponent title={t('create_an_account')}
                                                   onPress={() => handleSubmit()}/>

                            {/*divider*/}
                            <DividerWithTextComponent title={t('or_register_using')}/>

                            {/*social media*/}
                            <View style={styles.socialButtonsContainer}>
                                {/*<SocialButtonComponent
                                    icon={require("../../assets/images/icon-facebook.png")}
                                    text={t("facebook")}
                                    onPress={() => handleFacebookSubmit()}
                                    styleWidth={{width: 18}}
                                />*/}
                                <SocialButtonComponent
                                    icon={require("../../assets/images/icon-google.png")}
                                    text={t("google")}
                                    onPress={() => handleGoogleSubmit()}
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
        width: '100%',
        height: '100%',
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
        height: height * 0.07,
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
        width: 100,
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
        color: colors.white,
        fontSize: 10,
        marginTop: 4,
    },
});

export default RegisterScreen;
