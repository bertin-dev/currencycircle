import React, {useState} from "react";
import {
    ImageBackground,
    StyleSheet,
    Text,
    TextInput,
    View,
    Platform,
    KeyboardAvoidingView,
    TouchableWithoutFeedback,
    Keyboard
} from "react-native";
import {MaterialCommunityIcons} from "@expo/vector-icons";
import colors from "../styles/colors";
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../hooks/useCustomFonts";
import {validateEmail} from "../utils/validateEmail";
import {validatePassword} from "../utils/validatePassword";
import {User} from "../models/userModel";
import {height, width} from "../utils/dimensions";
import HeaderWithBackButtonComponent from "../components/HeaderWithBackButtonComponent";
import CustomButtonComponent from "../components/CustomButtonComponent";

const ChangePasswordScreen: React.FC<{ navigation: any }> = ({navigation}) => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const [user, setUser] = useState<User>({
        password: '',
        confirmPassword: '',
    });
    type FormErrors = {
        password?: string | null;
        confirmPassword?: string | null;
    };
    const [errors, setErrors] = useState<FormErrors>({} as FormErrors);
    const handleInputChange = (field: keyof FormErrors, value: string) => {
        let errorMessage: string | null;
        switch (field) {
            case 'password':
                errorMessage = validatePassword(value);
                break;
            case 'confirmPassword':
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
        newErrors.password = validatePassword(user.password!);
        newErrors.confirmPassword = validateEmail(user.confirmPassword!);
        if (user.password !== user.confirmPassword) {
            newErrors.confirmPassword = t('passwordMismatch');
        }
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some((error) => error !== undefined);
        return !hasErrors;
    };
    const handleSubmit = () => {
        const isFormValid = validateForm();
        if (!isFormValid) {
            const errorMessages = Object.values(errors).filter((error) => error !== undefined);
            alert(`Please fix the following errors:\n\n${errorMessages.join('\n')}`);
            return;
        }
        console.log(user);
        navigation.navigate('YourVerified');
    };

    if (!fontsLoaded) {
        return null;
    }

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{flex: 1}}>
                <ImageBackground source={require("../../assets/images/bg.png")} style={styles.background}>
                    <ImageBackground source={require("../../assets/images/bg-signin-forgot-newpassword.png")}
                                     style={styles.background}>

                        <HeaderWithBackButtonComponent
                            navigation={navigation}
                            title={t('new_password')}
                            subtitle={t('please_create_new_password')}
                        />

                        <View style={styles.formContainer}>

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

                            {/*confirm password*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('password_confirm')}
                                    value={user.confirmPassword}
                                    onChangeText={(value) => handleInputChange('confirmPassword', value)}
                                    secureTextEntry
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="lock" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

                            {/*submit button*/}
                            <CustomButtonComponent title={t('send')}
                                                   onPress={() => handleSubmit()}/>

                        </View>
                    </ImageBackground>
                </ImageBackground>
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    formContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: width * 0.05, // Adaptatif
        paddingVertical: height * 0.02,  // Adaptatif
        paddingBottom: Platform.OS === "ios" ? height * 0.05 : height * 0.02, // Gestion des différences entre iOS & Android
    },
    background: {
        flex: 1,
        resizeMode: "cover",
        ...StyleSheet.absoluteFillObject, // Ensures the background covers the entire screen
    },
    inputContainerRowRight: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 8,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    inputRow: {
        flex: 1,
        height: height * 0.06, // Hauteur adaptative des champs
        paddingHorizontal: 10,
        backgroundColor: '#fff',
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
    errorText: {
        color: colors.red,
        fontSize: 10,
        marginTop: 4,
    },
});

export default ChangePasswordScreen;
