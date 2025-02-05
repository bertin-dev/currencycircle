import React, {useState} from "react";
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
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
import SocialButtonComponent from "../components/SocialButtonComponent";
import {height, width} from "../utils/dimensions";
import {User} from "../models/userModel";
import {validateEmail} from "../utils/validateEmail";
import {validatePassword} from "../utils/validatePassword";
import LogoComponent from "../components/LogoComponent";
import CustomButtonComponent from "../components/CustomButtonComponent";
import DividerWithTextComponent from "../components/DividerWithTextComponent";
import TextFooterComponent from "../components/TextFooterComponent";

const LoginScreen: React.FC<{ navigation: any }> = ({navigation}) => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const [user, setUser] = useState<User>({
        email: '',
        password: '',
    });
    type FormErrors = {
        email?: string | null;
        password?: string | null;
    };
    const [errors, setErrors] = useState<FormErrors>({} as FormErrors);

    const handleInputChange = (field: keyof FormErrors, value: string) => {
        let errorMessage: string | null;
        switch (field) {
            case 'email':
                errorMessage = validateEmail(value);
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
        newErrors.email = validateEmail(user.email!);
        newErrors.password = validatePassword(user.password!);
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
                        <ScrollView contentContainerStyle={styles.container}>
                            <View style={styles.innerContainer}>
                                {/* Partie supérieure (Logo) */}
                                <LogoComponent/>

                                {/* Partie inférieure (Formulaire + Boutons) */}
                                <View style={styles.formContainer}>
                                    <Text style={styles.title}>{t('hey_welcome_back')}</Text>
                                    <Text style={styles.subtitle}>{t('login_to_your_account')}</Text>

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

                                    <View style={styles.inputContainerRowRight}>
                                        <TextInput
                                            placeholder="Password"
                                            value={user.password}
                                            onChangeText={(value) => handleInputChange('password', value)}
                                            secureTextEntry
                                            style={styles.inputRow}
                                        />
                                        <View style={styles.iconWrapperRight}>
                                            <MaterialCommunityIcons name="lock" size={20} color="#fff"/>
                                        </View>
                                    </View>
                                    {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

                                    <View style={styles.forgotPasswordContainer}>
                                        <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
                                            <Text style={styles.forgotPassword}>{t('forgot_password')}</Text>
                                        </TouchableOpacity>
                                    </View>

                                    {/*submit button*/}
                                    <CustomButtonComponent title={t('login')}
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


                                    <TextFooterComponent title={t('register_a_new_account')}
                                                         titleWithLink={t('signUp')}
                                                         onPressButton={() => navigation.navigate("Register")}/>

                                </View>

                            </View>
                        </ScrollView>
                    </ImageBackground>
                </ImageBackground>
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingHorizontal: width * 0.05, // Adaptatif
        paddingVertical: height * 0.02,  // Adaptatif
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
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingBottom: Platform.OS === "ios" ? height * 0.05 : height * 0.02, // Gestion des différences entre iOS & Android
    },
    background: {
        flex: 1,
        resizeMode: "cover",
        ...StyleSheet.absoluteFillObject, // Ensures the background covers the entire screen
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        color: colors.white,
        fontFamily: 'Montserrat',
    },
    subtitle: {
        fontSize: 16,
        fontWeight: 'medium',
        textAlign: 'center',
        marginBottom: 20,
        color: colors.white,
        fontFamily: 'Montserrat',
    },
    inputContainerRowRight: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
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
        backgroundColor: '#fff',
    },
    forgotPassword: {
        marginVertical: 8, // Espacement au-dessus et en dessous
        color: colors.white,
        fontSize: 13,
        textDecorationLine: "underline", // Texte souligné
        fontWeight: "regular",
        fontFamily: 'Montserrat',
    },
    forgotPasswordContainer: {
        width: "100%",
        alignItems: "flex-start"
    },
    errorText: {
        color: colors.red,
        fontSize: 10,
        marginTop: 4,
    },
});

export default LoginScreen;
