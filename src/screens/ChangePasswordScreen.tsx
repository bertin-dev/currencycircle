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
import {useAuthContext} from "../store/AuthContext";
import Toast from "react-native-toast-message";

const ChangePasswordScreen: React.FC<{ navigation: any }> = ({navigation}) => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const [errors, setErrors] = useState<FormErrors>({} as FormErrors);
    const [loading, setLoading] = useState(false);
    const { changePassword } = useAuthContext();
    const [user, setUser] = useState<User>({
        password: '',
        confirmPassword: '',
    });
    type FormErrors = {
        password?: string | null;
        confirmPassword?: string | null;
    };
    const handleInputChange = (field: keyof FormErrors, value: string) => {
        let errorMessage: string | null;
        switch (field) {
            case 'password':
                errorMessage = validatePassword(value) != null ? t(validatePassword(value)) : validatePassword(value);
                break;
            case 'confirmPassword':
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
        newErrors.password = validatePassword(user.password!);
        newErrors.confirmPassword = validatePassword(user.confirmPassword!);
        if (user.password !== user.confirmPassword) {
            newErrors.confirmPassword = t('passwordMismatch');
        }
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some((error) => error !== null);
        return !hasErrors;
    };
    const handleSubmit = async () => {
        const isFormValid = validateForm();
        if (!isFormValid) {
            const errorMessages = Object.values(errors).filter((error) => error !== null);
            alert(`${t('please_fix_the_following_errors')}:\n\n${errorMessages.join('\n')}`);
            return;
        } else {
            try {
                console.log(user);
                setErrors({} as FormErrors);
                setLoading(true);
                const response = await changePassword(user, "123456");
                if (response.success) {
                        Toast.show({
                            type: 'success',
                            text1: t('success'),
                            text2: response.message,
                            autoHide: true,
                            visibilityTime: 4000,
                            position: 'top',
                        });
                        setTimeout(() => {
                            navigation.navigate('YourVerified');
                        }, 2000);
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
                setLoading(false);
                Toast.show({
                    type: 'error_with_icon',
                    text1: t('error'),
                    text2: error.message,
                });
            } finally {
                setLoading(false);
            }
        }
    };

    if (!fontsLoaded) {
        return null;
    }

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{flex: 1}}>
                <ImageBackground source={require("../../assets/images/bg.png")}
                                 style={[styles.background, { width, height }]}
                                 resizeMode="cover">
                    <ImageBackground source={require("../../assets/images/bg-signin-forgot-newpassword.png")}
                                     style={[styles.background, { width, height }]}
                                     resizeMode="cover">

                        <HeaderWithBackButtonComponent
                            navigation={navigation}
                            title={t('new_password')}
                            subtitle={t('please_create_new_password')}
                        />

                        <View style={styles.formContainer}>

                            {/*password*/}
                            <View style={[styles.inputContainerRowRight, {marginTop: 0}]}>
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
                            {errors.confirmPassword && <Text style={styles.errorText}>{t(errors.confirmPassword)}</Text>}

                            {/*submit button*/}
                            <CustomButtonComponent title={t('send')}
                                                   disabled={loading}
                                                   isLoading={loading}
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
        alignItems: 'flex-start',
        width: '100%',
        paddingHorizontal: width * 0.05, // Adaptatif
        paddingVertical: height * 0.02,  // Adaptatif
        paddingBottom: Platform.OS === "ios" ? height * 0.05 : height * 0.02, // Gestion des différences entre iOS & Android
    },
    background: {
        width: '100%',
        height: '100%',
    },
    inputContainerRowRight: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        borderRadius: 8,
        marginTop: 15,
        borderWidth: 1,
        borderColor: '#ccc',
        width: '100%',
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
        color: colors.white,
        fontSize: 10,
        marginTop: 4,
    },
});

export default ChangePasswordScreen;
