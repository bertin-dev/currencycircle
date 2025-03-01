import React, { useEffect, useState} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuthContext } from "../store/AuthContext";
import {ActivityIndicator, StyleSheet, View} from "react-native";
import AppStack from "./AppStack";
import Toast from "react-native-toast-message";
import customToastConfig from "../components/CustomToastConfigComponent";
import AsyncStorage from "@react-native-async-storage/async-storage";
import '../../src/services/i18n';
import AuthStack from "./AuthStack";
import colors from "../styles/colors";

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
            <View style={styles.containerLoader}>
                <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
            </View>
        );
    }

    return (
        <>
            <NavigationContainer>
                {/*{ (viewedOnboarding && userToken === null) ? <AppStack/> : <AuthStack/> }*/}
                { userToken === null ? <AppStack/> : <AuthStack/> }
            </NavigationContainer>
            <Toast config={customToastConfig} />
        </>
    );
};

const styles = StyleSheet.create({
    containerLoader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
export default AppNavigator;
