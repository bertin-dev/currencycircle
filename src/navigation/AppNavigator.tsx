import React, { useEffect, useState} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuthContext } from "../store/AuthContext";
import {ActivityIndicator, View} from "react-native";
import AppStack from "./AppStack";
import Toast from "react-native-toast-message";
import customToastConfig from "../components/CustomToastConfigComponent";
import AsyncStorage from "@react-native-async-storage/async-storage";
import '../../src/services/i18n';
import AuthStack from "./AuthStack";

const AppNavigator: React.FC = () => {
    const { isLoading, userToken } = useAuthContext();
    const [viewedOnboarding, setViewedOnboarding] = useState(false);

    useEffect(() => {
        checkOnboarding();
    }, []);
    const checkOnboarding = async () => {
        try {
            const value = await AsyncStorage.getItem('@viewedOnboarding');
            if(value !== null){
                setViewedOnboarding(true);
            }
        } catch (err) {
            console.log('Error @checkOnboarding', err);
        } finally {

        }
    }


    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <>
            <NavigationContainer>
                { (viewedOnboarding && userToken === null) ? <AppStack/> : <AuthStack/> }
            </NavigationContainer>
            <Toast config={customToastConfig} />
        </>
    );
};

export default AppNavigator;
