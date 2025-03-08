import React, {useState} from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    ScrollView,
    Alert,
    Image,
    ImageBackground, Platform, TouchableOpacity,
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
import Toast from "react-native-toast-message";

type RootStackParamList = {
    PersonalInformation: { user: User };
};

type PersonalInformationRouteProp = RouteProp<RootStackParamList, 'PersonalInformation'>;
const PersonalInformationScreen: React.FC<{ navigation: any }> = ({navigation}) => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const route = useRoute<PersonalInformationRouteProp>();
    const {user} = route.params;
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [profileImage, setProfileImage] = useState<string | null>(null);
    const [errors, setErrors] = useState<FormErrors>({} as FormErrors);
    const [loading, setLoading] = useState(false);
    const { register, updateDocuments } = useAuthContext();
    const [isEditable, setIsEditable] = useState(false);
    const [personalInfoUser, setPersonalInfoUser] = useState<User>({
        title: user.title,
        name: user.name,
        email: user.email,
        userName: user.userName,
        country: user.country,
        countryCode: user.countryCode,
        phoneNumber: user.phoneNumber,
        password: user.password,
        dob: user.dob,
        profession: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        code: '',
    });
    type FormErrors = {
        profession?: string | null;
        addressLine1?: string | null;
        addressLine2?: string | null;
        city?: string | null;
        code?: string | null;
    };
    const handleCameraIconPress = async () => {
        // Demande des permissions pour la caméra et la galerie
        const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
        const galleryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (cameraPermission.status === 'granted' && galleryPermission.status === 'granted') {
            // Afficher la boîte de dialogue avec les options
            Alert.alert(
                t('upload_an_id'),
                t('select_option'),
                [
                    {text: t('camera'), onPress: () => pickImageFromCamera()},
                    {text: t('gallery'), onPress: () => pickImageFromGallery()},
                    {
                        text: t('delete'), onPress: () => {
                            setProfileImage(null);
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
        }
    };

    const handleInputChange = (field: keyof FormErrors, value: string) => {
        let errorMessage: string | null;
        switch (field) {
            case 'profession':
                errorMessage = validateProfession(value) != null ? t(validateProfession(value)) : validateProfession(value);
                setIsEditable(false); // Désactive le champ de texte après sélection
                break;
            case 'addressLine1':
                errorMessage = validateAddress(value) != null ? t(validateAddress(value)) : validateAddress(value);
                break;
            case 'city':
                errorMessage = validateCity(value) != null ? t(validateCity(value)) : validateCity(value);
                break;
            case 'code':
                errorMessage = validatePostalCode(value) != null ? t(validatePostalCode(value)) : validatePostalCode(value);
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
        newErrors.profession = validateProfession(personalInfoUser.profession!);
        newErrors.addressLine1 = validateAddress(personalInfoUser.addressLine1!);
        newErrors.city = validateCity(personalInfoUser.city!);
        newErrors.code = validatePostalCode(personalInfoUser.code!);

        // Mettre à jour l'état des erreurs
        setErrors(newErrors);

        // Vérifier s'il y a des erreurs
        const hasErrors = Object.values(newErrors).some((error) => error !== null);
        return !hasErrors; // Retourne true si le formulaire est valide, sinon false
    };

    const handleNext = async () => {
        const isFormValid = validateForm();

        if (!termsAccepted) {
            Alert.alert(t('general_conditions'), t('please_accept_the_terms_conditions'));
            return;
        }

        if (!isFormValid) {
            const errorMessages = Object.values(errors).filter((error) => error !== null);
            alert(`${t('please_fix_the_following_errors')}:\n\n${errorMessages.join('\n')}`);
            return;
        } else {
            try {
                personalInfoUser.tcs = true;
                console.log(personalInfoUser);
                setLoading(true);
                //STEP 1 REGISTER
                const response = await register(personalInfoUser);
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
                        navigation.navigate('OTPChecking', {user: personalInfoUser});
                    }, 2000);

                    //STEP 2 UPLOAD DOCUMENTS
                    /*const responseUploadDoc = await updateDocuments(personalInfoUser);
                    if (responseUploadDoc.success) {
                        Toast.show({
                            type: 'success',
                            text1: t('success'),
                            text2: response.message,
                            autoHide: true,
                            visibilityTime: 4000,
                            position: 'top',
                        });
                        //STEP 3 REDIRECT OTP SCREEN
                        setTimeout(() => {
                            navigation.navigate('OTPChecking', {user: personalInfoUser});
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
                    }*/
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
                    text2: error.message,
                    autoHide: true,
                    visibilityTime: 4000,
                    position: 'top',
                });
            } finally {
                setLoading(false);
            }
        }
    };

    const professionsData = [
        {
            category: "Technology & IT",
            professions: [
                "Software Engineer",
                "Data Scientist",
                "Product Manager",
                "UX/UI Designer",
                "IT Support Specialist",
                "Cybersecurity Analyst",
                "Network Engineer",
                "Cloud Engineer",
                "DevOps Engineer",
                "AI/ML Engineer",
                "Database Administrator",
                "Web Developer",
                "Mobile App Developer",
                "Game Developer",
                "Blockchain Developer",
                "System Administrator",
                "Technical Writer",
            ],
        },
        {
            category: "Business & Management",
            professions: [
                "Entrepreneur",
                "Business Analyst",
                "Project Manager",
                "Management Consultant",
                "Operations Manager",
                "Executive Assistant",
                "HR Manager",
                "Recruiter",
                "Sales Manager",
                "Customer Success Manager",
            ],
        },
        {
            category: "Finance & Accounting",
            professions: [
                "Accountant",
                "Financial Analyst",
                "Investment Banker",
                "Auditor",
                "Risk Analyst",
                "Tax Consultant",
                "Actuary",
                "Loan Officer",
                "Financial Planner",
            ],
        },
        {
            category: "Marketing & Communications",
            professions: [
                "Digital Marketer",
                "Social Media Manager",
                "Content Creator",
                "SEO Specialist",
                "Public Relations Specialist",
                "Brand Manager",
                "Copywriter",
                "Market Research Analyst",
                "Advertising Manager",
            ],
        },
        {
            category: "Legal & Compliance",
            professions: [
                "Lawyer",
                "Legal Consultant",
                "Paralegal",
                "Compliance Officer",
                "Corporate Counsel",
                "Judge",
                "Mediator",
            ],
        },
        {
            category: "Healthcare & Medicine",
            professions: [
                "Doctor",
                "Nurse",
                "Pharmacist",
                "Dentist",
                "Surgeon",
                "Psychologist",
                "Psychiatrist",
                "Physical Therapist",
                "Occupational Therapist",
                "Veterinarian",
                "Radiologist",
                "Medical Researcher",
                "Paramedic",
                "Dietitian/Nutritionist",
            ],
        },
        {
            category: "Education & Research",
            professions: [
                "Teacher",
                "Professor",
                "Lecturer",
                "Researcher",
                "Academic Advisor",
                "Librarian",
                "Special Education Teacher",
                "Tutor",
            ],
        },
        {
            category: "Engineering & Manufacturing",
            professions: [
                "Civil Engineer",
                "Mechanical Engineer",
                "Electrical Engineer",
                "Chemical Engineer",
                "Aerospace Engineer",
                "Biomedical Engineer",
                "Industrial Engineer",
                "Robotics Engineer",
                "Automotive Engineer",
                "Manufacturing Engineer",
            ],
        },
        {
            category: "Arts, Design & Entertainment",
            professions: [
                "Graphic Designer",
                "Fashion Designer",
                "Photographer",
                "Illustrator",
                "Interior Designer",
                "Musician",
                "Actor",
                "Film Director",
                "Video Editor",
                "Animator",
                "Art Curator",
            ],
        },
        {
            category: "Media & Journalism",
            professions: [
                "Journalist",
                "Editor",
                "News Anchor",
                "Broadcast Producer",
                "Radio Host",
                "Podcaster",
                "Scriptwriter",
            ],
        },
        {
            category: "Construction & Skilled Trades",
            professions: [
                "Architect",
                "Carpenter",
                "Electrician",
                "Plumber",
                "Welder",
                "Mason",
                "Roofer",
                "Surveyor",
                "Construction Manager",
            ],
        },
        {
            category: "Transportation & Logistics",
            professions: [
                "Driver (Taxi, Truck, Delivery, etc.)",
                "Pilot",
                "Flight Attendant",
                "Air Traffic Controller",
                "Ship Captain",
                "Logistics Coordinator",
                "Supply Chain Manager",
                "Warehouse Manager",
            ],
        },
        {
            category: "Hospitality & Tourism",
            professions: [
                "Chef",
                "Hotel Manager",
                "Event Planner",
                "Travel Agent",
                "Tour Guide",
                "Bartender",
                "Housekeeper",
            ],
        },
        {
            category: "Public Services & Government",
            professions: [
                "Police Officer",
                "Firefighter",
                "Military Personnel",
                "Diplomat",
                "Public Policy Analyst",
                "Government Officer",
            ],
        },
        {
            category: "Environmental & Agriculture",
            professions: [
                "Farmer",
                "Environmental Scientist",
                "Agricultural Engineer",
                "Ecologist",
                "Forestry Technician",
                "Fisheries Manager",
            ],
        },
        {
            category: "Sports & Fitness",
            professions: [
                "Fitness Trainer",
                "Sports Coach",
                "Athlete",
                "Yoga Instructor",
                "Sports Analyst",
            ],
        },
        {
            category: "Miscellaneous & Other",
            professions: [
                "Social Worker",
                "Clergy/Pastor",
                "Humanitarian Aid Worker",
                "Private Investigator",
                "Other",
            ],
        },
    ];

    if (!fontsLoaded) {
        return null;
    }

    return (
        <ImageBackground
            source={require('../../assets/images/bg.png')}
            style={[styles.background, { width, height }]}
            resizeMode="cover">
            <ImageBackground
                source={require('../../assets/images/bg-register.png')}
                style={[styles.background, { width, height }]}
                resizeMode="cover">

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
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('profession')}
                                    value={personalInfoUser.profession}
                                    editable={isEditable} // Rendre le champ non modifiable
                                    style={styles.input}
                                />
                                <View style={styles.iconWrapperPicker}>
                                    <Picker
                                        selectedValue={personalInfoUser.profession}
                                        onValueChange={(value) => handleInputChange('profession', value)}
                                        style={styles.picker}
                                        dropdownIconColor={colors.white}
                                        mode="dropdown">
                                        {/*{professionsData.map((category, index) => (
                                            <Picker.Item
                                                label={category.category}
                                                value={category.category}
                                                key={index}
                                                enabled={false} // Rendre non sélectionnable
                                            />
                                        ))}*/}
                                        {professionsData.map((category) =>
                                            category.professions.map((profession, index) => (
                                                <Picker.Item label={profession} value={profession} key={index} />
                                            ))
                                        )}
                                    </Picker>
                                </View>
                            </View>
                            {errors.profession && <Text style={styles.errorText}>{t(errors.profession)}</Text>}

                            {/*Address 1*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('address1')}
                                    value={personalInfoUser.addressLine1}
                                    onChangeText={(value) => handleInputChange('addressLine1', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="home" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.addressLine1 && <Text style={styles.errorText}>{t(errors.addressLine1)}</Text>}

                            {/*Address 2*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('address2')}
                                    value={personalInfoUser.addressLine2}
                                    onChangeText={(value) => handleInputChange('addressLine2', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="home" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.addressLine2 && <Text style={styles.errorText}>{t(errors.addressLine2)}</Text>}

                            {/*City*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('city')}
                                    value={personalInfoUser.city}
                                    onChangeText={(value) => handleInputChange('city', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="city" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.city && <Text style={styles.errorText}>{t(errors.city)}</Text>}

                            {/*Postal code*/}
                            <View style={styles.inputContainerRowRight}>
                                <TextInput
                                    placeholder={t('postal_code')}
                                    value={personalInfoUser.code}
                                    onChangeText={(value) => handleInputChange('code', value)}
                                    style={styles.inputRow}
                                />
                                <View style={styles.iconWrapperRight}>
                                    <MaterialCommunityIcons name="map-marker" size={20} color={colors.white}/>
                                </View>
                            </View>
                            {errors.code && <Text style={styles.errorText}>{t(errors.code)}</Text>}

                            <Text style={styles.uploadText}>
                                {t('upload_national_id_or_passport')}
                            </Text>
                            <TouchableOpacity style={styles.uploadContainer} onPress={handleCameraIconPress}>
                                {profileImage ? (
                                    <Image source={{ uri: profileImage! }} style={styles.uploadedImage} resizeMode="contain"/>
                                ) : (
                                    <>
                                        <MaterialCommunityIcons name="image-plus" size={50} color={colors.white} />
                                        <Text style={styles.uploadHint}>{t('accept_format')}</Text>
                                    </>
                                )}
                            </TouchableOpacity>


                            <View style={styles.termsContainer}>
                                <Checkbox
                                    value={termsAccepted}
                                    onValueChange={setTermsAccepted}
                                    style={styles.checkbox}
                                />
                                <TouchableOpacity onPress={() => navigation.navigate('TermsAndConditions')}>
                                    <Text style={styles.termsText}>
                                        {t('accept')} <Text style={styles.termsLink}>{t('terms')}</Text>
                                        {''} {t('and')} {''}
                                        <Text style={styles.termsLink}>{t('conditions')}</Text>
                                    </Text>
                                </TouchableOpacity>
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
        width: '100%',
        height: '100%'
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
        marginTop: 15,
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
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        marginBottom: 20,
    },
    errorText: {
        color: colors.white,
        fontSize: 10,
        marginTop: 4,
    },
    uploadedImage: {
        width: '100%',
        height: '100%',
        borderRadius: 10,
    },
    categoryItem: {
        fontWeight: 'bold',
    },
});

export default PersonalInformationScreen;
