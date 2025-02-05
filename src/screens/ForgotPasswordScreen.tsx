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
import {height, width} from "../utils/dimensions";
import {User} from "../models/userModel";
import {validateEmail} from "../utils/validateEmail";
import HeaderWithBackButtonComponent from "../components/HeaderWithBackButtonComponent";
import CustomButtonComponent from "../components/CustomButtonComponent";

const ForgotPasswordScreen: React.FC<{ navigation: any }> = ({navigation}) => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const [user, setUser] = useState<User>({
        email: '',
    });
    type FormErrors = {
        email?: string | null;
    };
    const [errors, setErrors] = useState<FormErrors>({} as FormErrors);

    const handleInputChange = (field: keyof FormErrors, value: string) => {
        let errorMessage: string | null;
        switch (field) {
            case 'email':
                errorMessage = validateEmail(value);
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
        navigation.navigate('ChangePassword');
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
                        {/* Bouton de retour */}
                        <HeaderWithBackButtonComponent
                            navigation={navigation}
                            title={t('forgot_password2')}
                            subtitle={t('verify_your_email')}
                        />
                        <View style={styles.formContainer}>
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder="Email Address"
                                    value={user.email}
                                    onChangeText={(value) => handleInputChange('email', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="email" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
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

export default ForgotPasswordScreen;
