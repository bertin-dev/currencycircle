import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, StyleSheet, Image } from 'react-native';
import { useTranslation } from "react-i18next";
import HomeScreen from "../screens/tab/HomeScreen";
import OffersScreen from "../screens/tab/OffersScreen";
import NotificationsScreen from "../screens/tab/NotificationsScreen";
import SettingsScreen from "../screens/tab/SettingsScreen";
import colors from "../styles/colors";
import { responsiveSize } from "../utils/responsiveSize";
import CurrencySelectorBase from "../components/CurrencySelectorBase";
import RateSwapScreen from "../screens/RateSwapScreen";
import ChatScreen from "../screens/ChatScreen";

export type AppStackParamList = {
    MainApp: undefined;
    CurrencySelectorBase: undefined;
    Chat: undefined;
    RateSwap: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();
const Tab = createBottomTabNavigator();

const Tabs = () => {
    const { t } = useTranslation();

    return (
        <Tab.Navigator
            screenOptions={{
                tabBarShowLabel: false,
                tabBarStyle: styles.tabBar,
            }}>
            {[
                { name: t('home'), component: HomeScreen, icon: require('../../assets/images/home.png') },
                { name: t('offers'), component: OffersScreen, icon: require('../../assets/images/offers.png') },
                { name: t('notifications'), component: NotificationsScreen, icon: require('../../assets/images/notifications.png') },
                { name: t('settings'), component: SettingsScreen, icon: require('../../assets/images/settings.png') }
            ].map(({ name, component, icon }) => (
                <Tab.Screen
                    key={name}
                    name={name}
                    component={component}
                    options={{
                        headerShown: false,
                        tabBarIcon: ({ focused }) => (
                            <View style={[styles.iconContainer, focused && styles.iconContainerFocused]}>
                                <Image source={icon} style={[styles.icon, focused ? styles.iconFocused : styles.iconDefault]} />
                            </View>
                        ),
                    }}
                />
            ))}
        </Tab.Navigator>
    );
};

const AuthStack: React.FC = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="MainApp">
            <Stack.Screen
                name="MainApp"
                component={Tabs}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="CurrencySelectorBase"
                component={CurrencySelectorBase}
            />
            <Stack.Screen
                name="Chat"
                component={ChatScreen}
            />
            <Stack.Screen
                name="RateSwap"
                component={RateSwapScreen}
            />
        </Stack.Navigator>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: colors.white,
        paddingHorizontal: responsiveSize(5.5),
        height: responsiveSize(16),
        shadowColor: colors.black,
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: -4 },
        shadowRadius: 10,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        justifyContent: 'center',
        paddingTop: responsiveSize(2),
    },
    iconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        width: responsiveSize(10),
        height: responsiveSize(10),
    },
    iconContainerFocused: {
        backgroundColor: colors.primary,
        borderRadius: 50,
        padding: responsiveSize(2),
        elevation: 5, // Effet d'ombre sur Android
        shadowColor: colors.black, // Effet d'ombre sur iOS
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 5,
    },
    icon: {
        width: responsiveSize(6),
        height: responsiveSize(6),
    },
    iconFocused: {
        tintColor: colors.white,
    },
    iconDefault: {
        tintColor: colors.gray,
    },
});

export default AuthStack;
