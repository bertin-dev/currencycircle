import React, {useState} from "react";
import {Text, TouchableOpacity, View} from "react-native";
import {useAuthContext} from "../../store/AuthContext";
import Toast from "react-native-toast-message";


const SettingsScreen: React.FC = () => {
    const {logout} = useAuthContext();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        try {
            setIsLoggingOut(true);
            // Simuler une requête de déconnexion avec un délai de 2 secondes
            logout();
            setTimeout(() => {
                setIsLoggingOut(false);
                console.log("User logged out");
                // Ajouter ici la logique de déconnexion (redirection, suppression des données, etc.)
            }, 2000);

        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: "error",
                text2: error.message,
                autoHide: true,
                visibilityTime: 4000,
                position: 'top',
            });
        } finally {
            setIsLoggingOut(false);
        }
    }
    return (
        <View style={{alignItems: 'center', justifyContent: 'center', flex: 1}}>
            <TouchableOpacity onPress={() => handleLogout()}>
                <Text>Logout</Text>
            </TouchableOpacity>
        </View>
    );

}

export default SettingsScreen;
