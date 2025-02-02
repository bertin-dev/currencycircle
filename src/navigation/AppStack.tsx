import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen from "../screens/OnboardingScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import OTPCheckingScreen from "../screens/OTPCheckingScreen";
import PersonalInformationScreen from "../screens/PersonalInformationScreen";
import ForgotPasswordScreen from "../screens/ForgotPasswordScreen";
import ChangePasswordScreen from "../screens/ChangePasswordScreen";
import PreviewOtpCheckingScreen from "../screens/PreviewOtpCheckingScreen";
import YoureVerifiedScreen from "../screens/YoureVerifiedScreen";

export type AppStackParamList = {
    Onboarding: undefined;
    Register: undefined;
    Login: undefined;
    OTPChecking: undefined;
    PersonalInformation: undefined;
    ForgotPassword: undefined;
    ChangePassword: undefined;
    PreviewOtpChecking: undefined;
    YoureVerified: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppStack: React.FC = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Onboarding">
            <Stack.Screen
                name="Onboarding"
                component={OnboardingScreen}
            />
            <Stack.Screen
                name="Register"
                component={RegisterScreen}
            />
            <Stack.Screen
                name="Login"
                component={LoginScreen}
            />
            <Stack.Screen
                name="OTPChecking"
                component={OTPCheckingScreen}
            />
            <Stack.Screen
                name="PersonalInformation"
                component={PersonalInformationScreen}
            />
            <Stack.Screen
                name="ForgotPassword"
                component={ForgotPasswordScreen}
            />
            <Stack.Screen
                name="ChangePassword"
                component={ChangePasswordScreen}
            />
            <Stack.Screen
                name="PreviewOtpChecking"
                component={PreviewOtpCheckingScreen}
            />
            <Stack.Screen
                name="YoureVerified"
                component={YoureVerifiedScreen}
            />
        </Stack.Navigator>
    );
};

export default AppStack;
