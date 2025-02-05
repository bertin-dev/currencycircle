import React, {useState} from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    ScrollView,
    Alert,
    ImageBackground, Platform,
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {MaterialCommunityIcons} from '@expo/vector-icons';
import Checkbox from 'expo-checkbox';
import colors from "../styles/colors";
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../hooks/useCustomFonts";
import {useAuthContext} from "../store/AuthContext";
import * as ImagePicker from "expo-image-picker";
import {height, width} from "../utils/dimensions";
import {User} from "../models/userModel";
import {RouteProp, useRoute} from "@react-navigation/native";
import {validateProfession} from "../utils/validateProfession";
import {validateAddress} from "../utils/validateAddress";
import {validateCity} from "../utils/validateCity";
import {validatePostalCode} from "../utils/validatePostalCode";
import LogoComponent from "../components/LogoComponent";
import CustomButtonComponent from "../components/CustomButtonComponent";

type RootStackParamList = {
    PersonalInformation: { user: User };
};

type PersonalInformationRouteProp = RouteProp<RootStackParamList, 'PersonalInformation'>;
const PersonalInformationScreen: React.FC<{ navigation: any }> = ({navigation}) => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const route = useRoute<PersonalInformationRouteProp>();
    const {user} = route.params;
    const [loading, setLoading] = useState(false);
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [profileImage, setProfileImage] = useState<string | null>(null);
    const {userInfo} = useAuthContext();
    const [errors, setErrors] = useState<FormErrors>({} as FormErrors);
    const [personalInfoUser, setPersonalInfoUser] = useState<User>({
        gender: user.gender,
        fullName: user.fullName,
        email: user.email,
        username: user.username,
        country: user.country,
        phoneNumber: user.phoneNumber,
        password: '',
        dateOfBirth: '',
        profession: '',
        address1: '',
        address2: '',
        city: '',
        postalCode: '',
    });
    type FormErrors = {
        profession?: string | null;
        address1?: string | null;
        address2?: string | null;
        city?: string | null;
        postalCode?: string | null;
    };
    const handleCameraIconPress = async () => {
        // Demande des permissions pour la caméra et la galerie
        const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
        const galleryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (cameraPermission.status === 'granted' && galleryPermission.status === 'granted') {
            // Afficher la boîte de dialogue avec les options
            Alert.alert(
                t('change_avatar'),
                t('select_option'),
                [
                    {text: t('camera'), onPress: () => pickImageFromCamera()},
                    {text: t('gallery'), onPress: () => pickImageFromGallery()},
                    {
                        text: t('delete'), onPress: () => {
                            setProfileImage(null);
                            userInfo.avatar = null
                        }, style: 'destructive'
                    },
                    {text: t('cancel'), style: 'cancel'}
                ]
            );
        } else {
            Alert.alert(t('required_permissions'), t("grant_permission"));
        }
    };

    const pickImageFromCamera = async () => {
        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled && result.assets && result.assets.length > 0) {
            setProfileImage(result.assets[0].uri);
        }
    };

    const pickImageFromGallery = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled && result.assets && result.assets.length > 0) {
            setProfileImage(result.assets[0].uri);
            userInfo.avatar = result.assets[0].uri;
        }
    };

    const handleInputChange = (field: keyof FormErrors, value: string) => {
        let errorMessage: string | null;
        switch (field) {
            case 'profession':
                errorMessage = validateProfession(value);
                break;
            case 'address1':
                errorMessage = validateAddress(value);
                break;
            case 'city':
                errorMessage = validateCity(value);
                break;
            case 'postalCode':
                errorMessage = validatePostalCode(value);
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
        setPersonalInfoUser((prevUser) => ({
            ...prevUser,
            [field]: value,
        }));
    };

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};
        // Valider chaque champ
        newErrors.profession = validateProfession(user.profession!);
        newErrors.address1 = validateAddress(user.address1!);
        newErrors.city = validateCity(user.city!);
        newErrors.postalCode = validatePostalCode(user.postalCode!);

        // Mettre à jour l'état des erreurs
        setErrors(newErrors);

        // Vérifier s'il y a des erreurs
        const hasErrors = Object.values(newErrors).some((error) => error !== undefined);
        return !hasErrors; // Retourne true si le formulaire est valide, sinon false
    };

    const handleNext = () => {
        const isFormValid = validateForm();

        if (!termsAccepted) {
            Alert.alert('Error', 'You must accept the Terms & Conditions.');
            return;
        }

        if (!isFormValid) {
            const errorMessages = Object.values(errors).filter((error) => error !== undefined);
            alert(`Please fix the following errors:\n\n${errorMessages.join('\n')}`);
            return;
        }
        console.log(personalInfoUser);

        navigation.navigate('OTPChecking', {user: personalInfoUser});
    };

    if (!fontsLoaded) {
        return null;
    }

    return (
        <ImageBackground
            source={require('../../assets/images/bg.png')}
            style={styles.background}>
            <ImageBackground
                source={require('../../assets/images/bg-register.png')}
                style={styles.backgroundOverlay}>

                <ScrollView contentContainerStyle={styles.container}>
                    <View style={styles.innerContainer}>
                        {/* Partie supérieure (Logo) */}
                        <LogoComponent/>
                        {/* Partie inférieure (Formulaire + Boutons) */}
                        <View style={styles.formContainer}>

                            <View style={styles.containerTitle}>
                                <Text style={styles.title}>{t('personal_information')}</Text>
                            </View>

                            {/*Profession*/}
                            <View style={styles.inputContainerWithPicker}>
                                <TextInput
                                    placeholder={t('profession')}
                                    value={personalInfoUser.profession}
                                    onChangeText={(value) => handleInputChange('profession', value)}
                                    style={[styles.input, styles.inputWithPicker]}
                                />
                                <View style={styles.iconWrapperPicker}>
                                    <Picker
                                        selectedValue={personalInfoUser.profession}
                                        //onValueChange={(itemValue) => setProfession(itemValue)}
                                        onValueChange={(value) => handleInputChange('profession', value)}
                                        style={styles.picker}
                                        mode="dropdown">
                                        <Picker.Item label="Engineer" value="Engineer"/>
                                        <Picker.Item label="Doctor" value="Doctor"/>
                                        <Picker.Item label="Teacher" value="Teacher"/>
                                    </Picker>
                                </View>
                            </View>
                            {errors.profession && <Text style={styles.errorText}>{errors.profession}</Text>}

                            {/*Address 1*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('address1')}
                                    value={personalInfoUser.address1}
                                    onChangeText={(value) => handleInputChange('address1', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="home" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.address1 && <Text style={styles.errorText}>{errors.address1}</Text>}

                            {/*Address 2*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('address2')}
                                    value={personalInfoUser.address2}
                                    onChangeText={(value) => handleInputChange('address2', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="home" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.address2 && <Text style={styles.errorText}>{errors.address2}</Text>}

                            {/*City*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('city')}
                                    value={personalInfoUser.city}
                                    onChangeText={(value) => handleInputChange('city', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="city" size={20} color="#fff"/>
                                </View>
                            </View>
                            {errors.city && <Text style={styles.errorText}>{errors.city}</Text>}

                            {/*Postal code*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('postal_code')}
                                    value={personalInfoUser.postalCode}
                                    onChangeText={(value) => handleInputChange('postalCode', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="map-marker" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.postalCode && <Text style={styles.errorText}>{errors.postalCode}</Text>}

                            <Text style={styles.uploadText}>
                                {t('upload_national_id_or_passport')}
                            </Text>
                            <View style={styles.uploadContainer}>
                                <MaterialCommunityIcons name="image-plus" size={50} color={colors.white}/>
                                <Text style={styles.uploadHint}>{t('accept_format')}</Text>
                            </View>

                            <View style={styles.termsContainer}>
                                <Checkbox
                                    value={termsAccepted}
                                    onValueChange={setTermsAccepted}
                                    style={styles.checkbox}
                                />
                                <Text style={styles.termsText}>
                                    {t('accept')} <Text style={styles.termsLink}>{t('terms')}</Text>
                                    {''} {t('and')} {''}
                                    <Text style={styles.termsLink}>{t('conditions')}</Text>
                                </Text>
                            </View>
                            <CustomButtonComponent title={t('next')}
                                                   onPress={() => handleNext()}
                                                   disabled={loading}
                                                   isLoading={loading}/>
                        </View>
                    </View>
                </ScrollView>

            </ImageBackground>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        flex: 1,
        resizeMode: 'cover',
        ...StyleSheet.absoluteFillObject,
    },
    backgroundOverlay: {
        flex: 1,
    },
    container: {
        flexGrow: 1,
        paddingHorizontal: width * 0.05,
        paddingVertical: height * 0.02,
        justifyContent: 'center',
        alignItems: "center",
    },
    innerContainer: {
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    formContainer: {
        flex: 1,
        width: '100%',
        paddingBottom: Platform.OS === "ios" ? height * 0.05 : height * 0.02,
    },
    containerTitle: {
        paddingVertical: 20
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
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
        height: height * 0.06,
        paddingHorizontal: 10,
        backgroundColor: colors.white,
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
    uploadHint: {
        marginTop: 10,
        color: '#aaa',
        textAlign: 'center',
        fontWeight: 'regular',
        fontFamily: 'Montserrat',
        fontSize: 14
    },
    termsContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    checkbox: {
        marginRight: 10,
    },
    termsText: {
        color: colors.white,
        fontWeight: 'medium',
        fontFamily: 'Montserrat',
        fontSize: 16
    },
    termsLink: {
        textDecorationLine: 'underline',
    },
    input: {
        flex: 1,
        padding: 10,
        borderRadius: 8,
        backgroundColor: colors.white,
    },
    iconWrapperPicker: {
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        margin: 2
    },
    picker: {
        width: 44,
        height: 44,
    },
    inputContainerWithPicker: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        backgroundColor: colors.white,
        marginVertical: 20,
    },
    inputWithPicker: {
        flex: 1,
        height: 50,
        paddingHorizontal: 10,
        backgroundColor: colors.white,
    },
    uploadText: {
        textAlign: 'center',
        marginVertical: 10,
        color: colors.white,
        fontWeight: 'medium',
        fontFamily: 'Montserrat',
        fontSize: 16
    },
    uploadContainer: {
        borderWidth: 1,
        borderColor: colors.primary,
        backgroundColor: colors.blue1,
        borderStyle: 'dashed',
        width: "100%",
        height: 139,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        marginBottom: 20,
    },
    errorText: {
        color: colors.red,
        fontSize: 10,
        marginTop: 4,
    },
});

export default PersonalInformationScreen;
