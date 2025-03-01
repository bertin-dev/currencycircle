import React, {useState, useEffect, useRef} from 'react';
import {View, Text, TextInput, StyleSheet, ImageBackground, TouchableOpacity} from 'react-native';
import CustomTextComponent from "../components/CustomTextComponent";
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../hooks/useCustomFonts";
import colors from "../styles/colors";
import {RouteProp, useRoute} from "@react-navigation/native";
import {formatTime} from "../utils/formatTime";
import {showErrorAlert} from "../components/ShowErrorAlertComponent";
import Toast from "react-native-toast-message";
import {User} from "../models/userModel";
import {useAuthContext} from "../store/AuthContext";
import HeaderWithBackButtonComponent from "../components/HeaderWithBackButtonComponent";
import {height, width} from "../utils/dimensions";

type RootStackEmail = {
    OTPChecking: { user: User };
};

type OTPCheckingRouteProp = RouteProp<RootStackEmail, 'OTPChecking'>;
const OTPCheckingScreen = ({navigation}: { navigation: any }) => {
    const [otp, setOtp] = useState<string[]>(Array(6).fill('')); // 6 input fields
    const [timer, setTimer] = useState<number>(600); // 600 seconds = 10 minutes
    const inputRefs = useRef<Array<TextInput | null>>([]); // Array of refs for OTP inputs
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const route = useRoute<OTPCheckingRouteProp>();
    const {user} = route.params;
    const {otpVerify, resendOtp} = useAuthContext();
    if (!fontsLoaded) {
        return null;
    }

    // Handle countdown timer
    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer(prevTimer => prevTimer - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            showErrorAlert({
                title: t('time_elapsed'),
                message: t('otp_code_expired'),
                buttons: [
                    {text: t('cancel'), onPress: () => console.log(t('cancel_pressed'))},
                    {
                        text: t('resend_otp'),
                        onPress: async () => {
                           await handleResendOtp();
                        },
                    },
                ]
            })
        }
    }, [timer]);

    // Déclencher handleSubmit automatiquement lorsque l'OTP est complet
    useEffect(() => {
        if (otp.every((digit) => digit !== '')) {
            handleSubmit();
        }
    }, [otp]);

    // Handle OTP input changes
    const handleOtpChange = (index: number, value: string) => {
        const newOtp = [...otp];
        if (/^[0-9]$/.test(value)) {
            newOtp[index] = value;
            setOtp(newOtp);
            // Move focus to the next input field
            if (value && index < otp.length - 1) {
                inputRefs.current[index + 1]?.focus();
            }
        } else if (value === '') {
            newOtp[index] = '';
            setOtp(newOtp);
            // Move focus to the previous input field on backspace
            if (index > 0) {
                inputRefs.current[index - 1]?.focus();
            }
        }
    };

    // Check if all OTP fields are filled
    const isOtpComplete = otp.every((digit) => digit !== '');

    // Validate OTP
    const handleSubmit = async () => {
        const otpCode = otp.join('');
        if (isOtpComplete) {
            try {
                const response = await otpVerify(user.email!, otpCode);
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
                        navigation.navigate('PreviewOtpChecking');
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
                Toast.show({
                    type: 'error',
                    text1: t('error'),
                    text2: error.response?.data?.message || error.message || 'Une erreur s\'est produite lors de la verification du code Otp',
                    autoHide: true,
                    visibilityTime: 4000,
                    position: 'top',
                });
            }
        } else {
            Toast.show({
                type: 'error',
                text1: t('error'),
                text2: t('please_enter_valid_otp'),
                autoHide: true,
                visibilityTime: 4000,
                position: 'top',
            });
        }
    };

    const handleResendOtp = async () => {
        try {
            const response = await resendOtp(user.email!);
            if (response.success) {
                console.log(t('otp_resend_successfully'), response.message);
                Toast.show({
                    type: 'success',
                    text1: t('success'),
                    text2: response.message,
                    autoHide: true,
                    visibilityTime: 4000,
                    position: 'top',
                });
                setTimeout(() => {
                    navigation.navigate('PreviewOtpChecking');
                }, 2000);
            } else {
                console.log(t('error_resending_otp'), response.message);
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
                text2: error.response?.data?.message || error.message || 'Une erreur s\'est produite lors de la verification du code Otp',
                autoHide: true,
                visibilityTime: 4000,
                position: 'top',
            });
        }
    };

    const removeLastThreeDigits = (number: string): string => {
        return number.substring(0, number.length - 3); // Retirer les trois derniers chiffres
    };

    return (
        <ImageBackground source={require("../../assets/images/bg.png")}
                         style={[styles.background, { width, height }]}
                         resizeMode="cover">
            <ImageBackground source={require("../../assets/images/bg-otp.png")}
                             style={[styles.background, { width, height }]}
                             resizeMode="cover">

                <HeaderWithBackButtonComponent
                    navigation={navigation}
                    title={t('verification_code')}
                    subtitle={t('verify_your_mobile_number')}
                />

                <View style={styles.container}>

                    <View style={styles.frame154}>
                        <CustomTextComponent style={styles.enterCode}>{t('enterOtpCode')}</CustomTextComponent>
                        <CustomTextComponent
                            style={styles.enterCodeDesc}>{t('enterOtpCodeDesc1')} {''} {user.countryCode!} {removeLastThreeDigits(user.phoneNumber!)} {'***'} {t('enterOtpCodeDesc2')}
                            <Text style={{color: colors.primary}}>{formatTime(timer)}</Text>
                        </CustomTextComponent>
                    </View>

                    {/* OTP Input Fields */}
                    <View style={styles.otpContainer}>
                        {otp.map((digit, index) => (
                            <TextInput
                                key={index}
                                style={styles.otpInput}
                                keyboardType="numeric"
                                maxLength={1}
                                value={digit}
                                placeholder={"?"}
                                onChangeText={(value) => handleOtpChange(index, value)}
                                ref={ref => inputRefs.current[index] = ref}
                            />
                        ))}
                    </View>

                    {/* Countdown Timer */}
                    <TouchableOpacity onPress={() => handleResendOtp()}>
                        <Text style={styles.timerText}>{t('resendCode')}</Text>
                    </TouchableOpacity>
                </View>
            </ImageBackground>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
        paddingHorizontal: 25,
    },
    background: {
        width: '100%',
        height: '100%'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    otpInput: {
        width: 45,
        height: 45,
        borderWidth: 2,
        textAlign: 'center',
        fontSize: 18,
        borderColor: colors.primary,
        color: colors.primary,
        backgroundColor: colors.white,
        borderRadius: 15,
        fontFamily: 'Montserrat',
        fontWeight: "bold",
    },
    timerText: {
        textAlign: 'center',
        fontFamily: 'Montserrat',
        fontWeight: "semibold",
        fontSize: 16,
        color: colors.primary,
        marginBottom: 20,
    },
    frame154: {
        marginBottom: 15,
        alignItems: 'flex-start',
    },
    enterCode: {
        fontFamily: 'Montserrat',
        fontWeight: 'bold',
        fontSize: 28,
        color: colors.white,
        marginBottom: 7,
    },
    enterCodeDesc: {
        fontFamily: 'Montserrat',
        fontSize: 16,
        color: colors.white,
        fontWeight: 'medium',
    },
});

export default OTPCheckingScreen;
