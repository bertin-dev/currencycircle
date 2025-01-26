import { useFonts } from 'expo-font';

export const useCustomFonts = () => {
    const [fontsLoaded] = useFonts({
        Montserrat: require('../../assets/fonts/montserrat/Montserrat-Regular.ttf'),
        Inter: require('../../assets/fonts/inter/Inter-Regular.otf'),
    });

    return fontsLoaded;
};
