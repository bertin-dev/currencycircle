import React, {createContext, useEffect, useState, ReactNode, useContext} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios, {AxiosRequestConfig} from "axios";
import {User} from "../models/userModel";
import {ApiResponse} from "../models/apiResponse";
import * as WebBrowser from 'expo-web-browser';
import * as Linking from "expo-linking";
import { BASE_URL } from '@env';
import {Convert, ConvertResponse} from "../models/convertModel";
import {Currency} from "../models/currency";
import TcsModel from "../models/tcsModel";
import {Offer} from "../models/offerModel";


interface AuthContextType {
    login: (user: User) => Promise<ApiResponse<User>>;
    logout: () => void;
    isLoading: boolean;
    userToken: string | null;
    userInfo: User | null;
    register: (user: User) => Promise<ApiResponse<User>>;
    otpVerify: (email: string, otpCode: string) => Promise<ApiResponse<User>>;
    resendOtp: (emailOrPhone: string) => Promise<ApiResponse<User>>;
    changePassword: (user: User, otpCode: string) => Promise<ApiResponse<User>>;
    forgotPassword: (user: User) => Promise<ApiResponse<User>>;
    updateDocuments: (user: User) => Promise<ApiResponse<User>>;
    googleAuth: () => void;
    facebookAuth: () => void;
    getConvertCurrency: (convert: Convert) => Promise<ApiResponse<ConvertResponse>>;
    isLoadingConvertCurrency: boolean;
    currencyData: Currency;
    onSelectCurrency: any;
    fromCurrency: string;
    toCurrency: string;
    terms: TcsModel[] | null;
    offers: Offer[];
    createOffer: (offerData: Omit<Offer, 'id' | 'createdAt' | 'status'>) => Promise<void>;
    fetchOffers: () => Promise<void>;
    fetchMatchedTradesAndDiscussions: () => Promise<void>;
    conversionData: {
        fromCurrency: string;
        toCurrency: string;
        fromAmount: number;
        rate?: number;
        toAmount: string;
    } | null;
    setConversionData: (data: {
        fromCurrency: string;
        toCurrency: string;
        fromAmount: number;
        rate?: number;
        toAmount: string;
    }) => void;

}

// Définition des types pour les props du provider
interface AuthProviderProps {
    children: ReactNode;
}

// Création du contexte avec un type par défaut
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [userToken, setUserToken] = useState<string | null>(null);
    const [userInfo, setUserInfo] = useState<User | null>(null);
    const [isLoadingConvertCurrency, setIsLoadingConvertCurrency] = useState(false);
    const currencies: Record<string, number> = {
        "AED": 0.2722940776,
        "AFN": 0.014648439,
        "ALL": 0.0109917904,
        "AMD": 0.002582407,
        "ANG": 0.555865394,
        "AOA": 0.0010891381,
        "ARS": 0.0010058351,
        "AUD": 0.6669177684,
        "AWG": 0.5586592179,
        "AZN": 0.5882445953,
        "BAM": 0.5514970297,
        "BBD": 0.5,
        "BDT": 0.0083701444,
        "BGN": 0.5514970297,
        "BHD": 2.6595744681,
        "BIF": 0.0003417659,
        "BMD": 1,
        "BND": 0.7564148527,
        "BOB": 0.1442973547,
        "BRL": 0.1755978929,
        "BSD": 1,
        "BTC": 75614.3667296786,
        "BTN": 0.0118609664,
        "BWP": 0.0750453539,
        "BYN": 0.3058078495,
        "BYR": 0.0000305808,
        "BZD": 0.4950242297,
        "CAD": 0.7207765098,
        "CDF": 0.000349464,
        "CHF": 1.1455347914,
        "CLP": 0.0010522354,
        "CNH": 0.1398040577,
        "CNY": 0.1400069797,
        "COP": 0.0002299059,
        "CRC": 0.0019575481,
        "CUC": 1,
        "CUP": 0.0416811788,
        "CVE": 0.0097817578,
        "CZK": 0.042695372,
        "DJF": 0.0056151071,
        "DKK": 0.1446159516,
        "DOP": 0.0165853895,
        "DZD": 0.0074919681,
        "EEK": 0.0689371287,
        "EGP": 0.0202949949,
        "ERN": 0.0666666667,
        "ETB": 0.0081259254,
        "EUR": 1.0786344355,
        "FJD": 0.4466220475,
        "FKP": 1.2984354373,
        "GBP": 1.2984354373,
        "GEL": 0.3663031219,
        "GGP": 1.2984354373,
        "GHS": 0.0609716307,
        "GIP": 1.2984354373,
        "GMD": 0.0139837267,
        "GNF": 0.0001159583,
        "GTQ": 0.1294829689,
        "GYD": 0.0047909163,
        "HKD": 0.1286655927,
        "HNL": 0.0396339751,
        "HRK": 0.1431593915,
        "HTG": 0.0076035154,
        "HUF": 0.0026654308,
        "IDR": 0.0000641209,
        "ILS": 0.2686059306,
        "IMP": 1.2984354373,
        "INR": 0.0118609664,
        "IQD": 0.0007637355,
        "IRR": 0.0000237755,
        "ISK": 0.0072728987,
        "JEP": 1.2984354373,
        "JMD": 0.0063206955,
        "JOD": 1.4104372355,
        "JPY": 0.0065269009,
        "KES": 0.0077522636,
        "KGS": 0.0116007184,
        "KHR": 0.0002470792,
        "KMF": 0.0021924901,
        "KPW": 0.0011112237,
        "KRW": 0.0007216219,
        "KWD": 3.2611551251,
        "KYD": 1.2106476942,
        "KZT": 0.0020350185,
        "LAK": 0.000045651,
        "LBP": 0.0000111304,
        "LKR": 0.0034187011,
        "LRD": 0.0052598648,
        "LSL": 0.0576750848,
        "LTL": 0.3123941252,
        "LVL": 1.5347672675,
        "LYD": 0.2061880323,
        "MAD": 0.1013527528,
        "MDL": 0.0557822239,
        "MGA": 0.0002164214,
        "MKD": 0.017548583,
        "MMK": 0.0004764498,
        "MNT": 0.0002927417,
        "MOP": 0.1249180511,
        "MRU": 0.0251463793,
        "MUR": 0.0215293889,
        "MVR": 0.0648195421,
        "MWK": 0.0005760138,
        "MXN": 0.0503805102,
        "MYR": 0.2270745016,
        "MZN": 0.015647858,
        "NAD": 0.0576750848,
        "NGN": 0.0005954483,
        "NIO": 0.0271821416,
        "NOK": 0.0920777415,
        "NPR": 0.0074096308,
        "NTD": 0.0337206,
        "NZD": 0.6018553117,
        "OMR": 2.5973330233,
        "PAB": 1,
        "PEN": 0.265994189,
        "PGK": 0.2500760009,
        "PHP": 0.0171525848,
        "PKR": 0.0035983863,
        "PLN": 0.2499922498,
        "PYG": 0.0001288982,
        "QAR": 0.2747252747,
        "RON": 0.216735521,
        "RSD": 0.0092196869,
        "RUB": 0.0102453993,
        "RWF": 0.0007323356,
        "SAR": 0.2666666667,
        "SBD": 0.1190555681,
        "SCR": 0.0710008262,
        "SDG": 0.0016624803,
        "SEK": 0.0933454029,
        "SGD": 0.7564148527,
        "SHP": 1.2984354373,
        "SKK": 0.0358041039,
        "SLE": 0.0441534016,
        "SLL": 0.0000440506,
        "SOS": 0.0017546493,
        "SPL": 6.000000024,
        "SRD": 0.0286088633,
        "STN": 0.0436938303,
        "SVC": 0.1142857143,
        "SYP": 0.0000764048,
        "SZL": 0.0576750848,
        "THB": 0.0293413508,
        "TJS": 0.0941022469,
        "TMT": 0.2849976903,
        "TND": 0.3213252924,
        "TOP": 0.4196474101,
        "TRY": 0.0291745772,
        "TTD": 0.1473388545,
        "TVD": 0.6669177684,
        "TWD": 0.0310631234,
        "TZS": 0.0003724064,
        "UAH": 0.0241950789,
        "UGX": 0.000272515,
        "USD": 1,
        "UYU": 0.0239338717,
        "UZS": 0.0000780372,
        "VED": 0.0228689428,
        "VEF": 2.77168e-7,
        "VES": 0.0228689428,
        "VND": 0.0000394154,
        "VUV": 0.0082819621,
        "WST": 0.3611289467,
        "XAF": 0.0016443676,
        "XCD": 0.3695685925,
        "XDR": 1.3291497477,
        "XOF": 0.0016443676,
        "XPF": 0.0090389566,
        "YER": 0.0039980749,
        "ZAR": 0.0576750848,
        "ZMW": 0.0368487356,
        "ZWD": 0.00276319,
        "ZWL": 0.0000147856
    };
    const [currencyData, setCurrencyData] = useState<Currency>({});

    const currencyKeys = Object.keys(currencies);
    const [fromCurrency, setFromCurrency] = useState(userInfo?.currency ?? currencyKeys[164]); // Ex: "USD"
    const [toCurrency, setToCurrency] = useState(currencyKeys[155]);
    const [terms, setTerms] = useState<TcsModel[] | null >(null);
    //const [offers, setOffers] = useState<Offer[]>([]);

    const [conversionData, setConversionData] = useState<AuthContextType["conversionData"]>(null);

    // Dans AuthContext.tsx
    const [offers, setOffers] = useState<Offer[]>([
        {
        id: 'mock1',
        from: 'USD',
        to: 'XAF',
        fromAmount: 1200,
        toAmount: 792000,
        rate: 660,
        status: 'matched',
        createdAt: new Date(),
        matchesCount: 3,
        matchedUsers: [{
            id: 'user1',
            name: 'Tikston',
            avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
            location: "Yaounde",
            completedTrades: 15,
            averageCompletionTime: '24h',
            rating: 5
        }]
    },
        {
            id: 'mock2',
            from: 'USD',
            to: 'XAF',
            fromAmount: 1200,
            toAmount: 792000,
            rate: 560,
            status: 'pending',
            createdAt: new Date(),
            matchesCount: 0,
            matchedUsers: []
        },
    ]);

    const onSelectCurrency = (currency: Currency, type: string) => {
        const currencyKeys = Object.keys(currency);
        console.log(currencyKeys[0]);
        if(type === "fromCurrency") {
            setFromCurrency(currencyKeys[0]);
        } else {
            setToCurrency(currencyKeys[0]);
        }
    };
    /**
     * Registers a new user via the API.
     * @async
     * @function register
     * @param {User} newUser - Object containing the new user's information.
     * @returns {Promise<ApiResponse<User>>} - API response including status, message, and user data.
     * @throws {Error} - Returns an error message in case of network issues or registration failure.
     *
     * Example usage:
     * const response = await register({ username: 'JohnDoe', password: '12345' });
     * console.log(response);
     */
    const register = async (newUser: User): Promise<ApiResponse<User>> => {
        console.info(newUser);
        console.info(`${BASE_URL}/signup`);
        try {
            // Appel API pour l'enregistrement de l'utilisateur
            const response =
                await axios.post<ApiResponse<User>>(`${BASE_URL}/signup`, newUser);
            const userData = response.data;
            if (userData.success) {
                console.log(userData);
                return {
                    success: userData.success,
                    message: userData.message,
                    data: userData.data
                };
            }
            else {
                // Gérer les erreurs retournées par l'API
                return {
                    success: userData.success,
                    message: userData.message || 'Enregistrement échoué',
                };
            }
        } catch (error: any) {
            // Gestion des erreurs (par exemple, erreur réseau ou autre)
            console.error(error);
            console.table(error);
            return {
                success: false,
                message: error.response?.data?.message || error.message || 'Une erreur s\'est produite lors de l\'enregistrement.'
            };
        }
    };
    /**
     * Authenticates a user using an OTP-based login system.
     * @async
     * @function login
     * @param {User} user - Object containing the new user's information.
     * @returns {Promise<ApiResponse<User>>} - API response including status, message, and user data.
     * @throws {Error} - Returns an error message in case of network issues or login failure.
     *
     * Example usage:
     * const response = await login('johndoe@example.com', '12345');
     * console.log(response);
     */
    const login = async (user: User): Promise<ApiResponse<User>> => {
        try {
            const response = await axios
                .post<ApiResponse<User>>(`${BASE_URL}/login`, {
                    'email': user.email,
                    'password': user.password
                });
            const userData = response.data;
            if (userData.success) {
                console.log(userData);
                setUserInfo(userData.data as User);
                setUserToken(userData.data!.accessToken!);
                AsyncStorage.setItem("userInfo", JSON.stringify(userData.data));
                AsyncStorage.setItem("userToken", userData.data!.accessToken!);
                return {
                    success: userData.success,
                    message: userData.message,
                    data: userData.data
                };
            } else {
                return {
                    success: userData.success,
                    message: userData.message || 'login failed',
                };
            }
        } catch (error: any) {
            console.error(error);
            return {
                success: false,
                message: error.response?.data?.message || error.message || 'Une erreur s\'est produite lors de l\'authentification.'
            };
        }
    };
    /**
     * Logs out the current user by calling the API and removing local data.
     * @function logout
     *
     * Example usage:
     * logout();
     */
    const logout = () => {
        setIsLoading(true);
        axios.get(`${BASE_URL}/logout`)
            .then((res) => {
                const userData = res.data;
                console.log(userData);
                setUserToken(null);
                AsyncStorage.removeItem("userInfo");
                AsyncStorage.removeItem("userToken");
            })
            .catch((e) => {
                console.log(`Logout error ${e}`);
            });
        setIsLoading(false);
    };
    /**
     * Checks if a user is currently logged in by retrieving user data from AsyncStorage.
     * Updates the state with the user's information if found.
     * @async
     * @function isLoggedIn
     * @throws {Error} - Logs an error if retrieval or parsing fails.
     *
     * Example usage:
     * useEffect(() => {
     *   isLoggedIn();
     * }, []);
     */
    const isLoggedIn = async () => {
        try {
            setIsLoading(true);
            const storedUserToken = await AsyncStorage.getItem("userToken");
            const storedUserInfo = await AsyncStorage.getItem("userInfo");
            if (storedUserInfo) {
                const parsedUserInfo = JSON.parse(storedUserInfo) as User;
                setUserInfo(parsedUserInfo);
                setUserToken(storedUserToken);
                setCurrencyData(currencies);
            } else {
                console.log("Aucun utilisateur trouvé.");
                fetchTcs().then(r => console.info('load terme & conditions'));
            }
        } catch (e) {
            console.log(`isLogged in error ${e}`);
        } finally {
            setIsLoading(false);
        }
    };
    /**
     * This effect runs when the component mounts to perform several actions:
     * 1. Checks if the user is logged in by calling `isLoggedIn()`.
     * 2. Fetches the user's assets by calling `fetchAssets()`.
     * 3. If a `userToken` is available, fetches the user's balance by calling `fetchBalance()`.
     *
     * The effect is only triggered once when the component is mounted due to the empty dependency array `[]`.
     *
     * @useEffect
     * @returns {void}
     */
    useEffect(() => {
        isLoggedIn(); // Checks if the user is logged in
    }, []); // Empty dependency array ensures it only runs once on mount

    useEffect(() => {
        if (userInfo) {
            setCurrencyData(currencies);
        }
    }, [userInfo]);


    /**
     * Verifies a user's OTP code and updates user session information.
     * @function otpVerify
     * @param {string} email - The user's email or phone number used for login.
     * @param {string} otpCode - The one-time password (OTP) to verify.
     *
     * Example usage:
     * otpVerify('user@example.com', '123456');
     */
    const otpVerify = async (email: string, otpCode: string): Promise<ApiResponse<User>> => {
        let success = false;
        let message = '';
        setIsLoading(true);
        const data = {
            'email': email,
            'otp': otpCode
        }
        axios.post<ApiResponse<User>>(`${BASE_URL}/verify`, data)
            .then((res) => {
                const userData = res.data;
                console.log(userData);
                setIsLoading(false);
                if(userData.success) {
                    success = userData.success;
                    message = userData.message;
                } else {
                    // Gérer les erreurs retournées par l'API
                    success = userData.success;
                    message = userData.message || 'send Otp error';
                }
            })
            .catch((e) => {
                setIsLoading(false);
                success = false;
                message = e.response?.data?.message || e.message || 'Une erreur s\'est produite lors de la verification du code Otp';
            });
        return {
            success: success,
            message: message
        }
    };
    /**
     * Resends the OTP to the user via the API.
     * @async
     * @function resendOtp
     * @param {string} email - The user's email or phone number.
     * @returns {Promise<ApiResponse<User>>} - API response containing the status and message.
     * @throws {Error} - Logs an error if the request fails.
     *
     * Example usage:
     * const response = await resendOtp('user@example.com');
     * console.log(response);
     */
    const resendOtp = async (email: string): Promise<ApiResponse<User>> => {
        try {
            setIsLoading(true);
            const response = await axios
                .post<ApiResponse<User>>(`${BASE_URL}/resendOTP`, {
                    'email': email
                });
            const userData = response.data;
            console.log(userData);
            if(userData.success) {
                // Retourner la réponse en cas de succès
                return {
                    success: userData.success,
                    message: userData.message,
                    data: userData.data
                };
            } else {
                // Gérer les erreurs retournées par l'API
                return {
                    success: userData.success,
                    message: userData.message || 'Resend Otp error',
                };
            }
        } catch (error: any) {
            console.log(`Resend Otp error: ${error}`);
            return {
                success: false,
                message: error.response?.data?.message || error.message || 'Une erreur s\'est produite lors du renvoi de l\' otp.'
            };
        } finally {
            setIsLoading(false);
        }
    };
    /**
     * Changes the user's password by calling the API.
     * @async
     * @function changePassword
     * @param {User} user - Object containing The user's current and new password.
     * @param {string} otpCode - The one-time password (OTP) to verify.
     * @returns {Promise<ApiResponse<User>>} - API response containing the status and message.
     * @throws {Error} - Logs an error if the request fails.
     *
     * Example usage:
     * const response = await changePassword({oldPassword: '1234', newPassword: '1234'});
     * console.log(response);
     */
    const changePassword = async (user: User, otpCode: string): Promise<ApiResponse<User>> => {
        const header = {
            headers: {
                Token: userToken,
                'Content-Type': 'application/json',
            },
        };
        try {
            const response = await axios
                .put<ApiResponse<User>>(`${BASE_URL}/password/reset`, {
                    "otp": otpCode,
                    "password": user.password,
                    "confirmPassword" : user.confirmPassword,
                }, header);
            const userData = response.data;
            if(userData.success) {
                console.log(userData);
                // Retourner la réponse en cas de succès
                return {
                    success: userData.success,
                    message: userData.message,
                    data: userData.data
                };
            } else {
                // Gérer les erreurs retournées par l'API
                return {
                    success: userData.success,
                    message: userData.message || 'Resend Otp error',
                };
            }
        } catch (error: any) {
            console.log(`Resend Otp error ${error}`);
            return {
                success: false,
                message: error.response?.data?.message || error.message || 'Une erreur s\'est produite lors du renvoi de l\' otp.'
            };
        }
    };

    /**
     * forgot Password the user's by calling the API.
     * @async
     * @function forgotPassword
     * @param {User} user - Object containing The user's email.
     * @returns {Promise<ApiResponse<User>>} - API response containing the status and message.
     * @throws {Error} - Logs an error if the request fails.
     *
     * Example usage:
     * const response = await forgotPassword({email: "bertin.dev@outlook.fr"});
     * console.log(response);
     */
    const forgotPassword = async (user: User): Promise<ApiResponse<User>> => {
        const header = {
            headers: {
                Token: userToken,
                'Content-Type': 'application/json',
            },
        };
        try {
            const response = await axios
                .post<ApiResponse<User>>(`${BASE_URL}/password/forgot`, {
                    "email": user.email
                }, header);
            const userData = response.data;
            if(userData.success) {
                console.log(userData);
                // Retourner la réponse en cas de succès
                return {
                    success: userData.success,
                    message: userData.message,
                    data: userData.data
                };
            } else {
                // Gérer les erreurs retournées par l'API
                return {
                    success: userData.success,
                    message: userData.message || 'Resend Otp error',
                };
            }
        } catch (error: any) {
            console.log(`Resend Otp error ${error}`);
            return {
                success: false,
                message: error.response?.data?.message || error.message || 'Une erreur s\'est produite lors du renvoi de l\' otp.'
            };
        }
    };

    /**
     * update the user's document.
     * @async
     * @function updateDocuments
     * @param {User} newUser - The user's updated information.
     * @returns {Promise<ApiResponse<User>>} - API response containing the status, message, and updated user data.
     * @throws {Error} - Logs detailed error information in case of failure.
     *
     * Example usage:
     * const updatedUser = {
     *   email: 'jane.doe@example.com',
     *   recto: { uri: 'path/to/avatar.jpg' }
     * };
     * const response = await updateProfile(updatedUser);
     * console.log(response);
     */
    const updateDocuments = async (newUser: User): Promise<ApiResponse<User>> => {
        let requestData: FormData | User = newUser;
        const getHeaders = (hasAvatar: boolean, token?: string) => {
            return {
                headers: {
                    Token: token || '',
                    'Content-Type': hasAvatar ? 'multipart/form-data' : 'application/json',
                }
            };
        };
        try {
            const headers = getHeaders(newUser.avatar, newUser.accessToken);
            // Vérifiez si un document est fourni
            if (newUser.avatar) {
                const formData = new FormData();
                formData.append('avatar', {
                    uri: newUser.avatar,
                    type: 'image/jpeg',
                    name: `avatar_${newUser.name ?? newUser.userName}.jpg`,
                } as any);

                // Ajoutez les autres champs utilisateur au FormData
                Object.keys(newUser).forEach((key) => {
                    if (key !== 'avatar' && newUser[key as keyof User] !== undefined) {
                        formData.append(key, newUser[key as keyof User] as string);
                    }
                });
                requestData = formData;
            }

            // Interceptors pour logguer les requêtes et réponses
            axios.interceptors.request.use(
                async (config: AxiosRequestConfig): Promise<any> => {
                    console.log("Axios Request:", config);
                    return config;
                },
                (error) => {
                    return Promise.reject(error);
                }
            );
            axios.interceptors.response.use((response) => {
                console.log("Axios Response:", response);
                return response;
            }, (error) => {
                console.error("Axios Error Response:", error.response);
                return Promise.reject(error);
            });
            // Appel API pour l'upload des documents utilisateur
            const response = await axios.post<ApiResponse<User>>(`${BASE_URL}/upload`,requestData, headers);
            const updateProfileData = response.data;
            console.log(updateProfileData.data);

            // Vérifiez si la réponse est un succès
            if (updateProfileData.success) {
                return {
                    success: updateProfileData.success,
                    message: updateProfileData.message,
                    data: updateProfileData.data,
                };
            } else {
                return {
                    success: updateProfileData.success,
                    message: updateProfileData.message || 'Upload du document échouée',
                };
            }
        } catch (error: any) {
            console.error('Erreur lors de l\'upload du document :', error);
            console.error(error.message);
            // Détails d'erreur réseau étendus
            console.error('Détails de l\'erreur réseau:', JSON.stringify(error, null, 2));
            return {
                success: false,
                message: error.response?.data?.message || error.message || 'Une erreur est survenue lors de la modification.',
            };
        }
    };

    const facebookAuth = async () => {
        setIsLoading(true);
        const header = {
            headers: {
                'Content-Type': 'application/json',
            },
        };
        await WebBrowser.openBrowserAsync(`${BASE_URL}/auth/facebook`);
        /*axios.get(`${BASE_URL}/auth/facebook`, header)
            .then((res) => {
                const userData = res.data;
                console.log(userData);
            })
            .catch((e) => {
                console.log(`Facebook Auth error ${e.message}`);
            });*/
        setIsLoading(false);
    };

    const googleAuth = async () => {
        setIsLoading(true);
        //await WebBrowser.openBrowserAsync(`${BASE_URL}/auth/google`);
        const result = await WebBrowser.openAuthSessionAsync(
            `${BASE_URL}/auth/google`,
            Linking.createURL("redirect")
        );

        if (result.type === "success" && result.url) {
            handleRedirect(result.url);
        }
        setIsLoading(false);
    };

    const handleRedirect = async (url: string) => {
        const queryParams = new URLSearchParams(url.split("?")[1]);
        const token = queryParams.get("token");

        if (token) {
            fetchUserInfo(token);
        }
    };
    const fetchUserInfo = async (token: string) => {
        try {
            const response = await fetch(`${BASE_URL}/auth/me`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await response.json();

            setUserInfo(data as User);
            setUserToken(data.accessToken);
            AsyncStorage.setItem("userInfo", JSON.stringify(data));
            AsyncStorage.setItem("userToken", data.accessToken);
        } catch (error) {
            console.error("Erreur de récupération des infos utilisateur", error);
        }
    };

    const getConvertCurrency = async (convert: Convert): Promise<ApiResponse<ConvertResponse>> => {
        console.info(convert);
        setIsLoadingConvertCurrency(true);
        try {
            const response =
                await axios.post<ApiResponse<ConvertResponse>>(`${BASE_URL}/latest`, {
                    "from": `${convert.from}`,
                    "to": `${convert.to}`
                });
            const resultConvert = response.data;
            console.log(`------------------${resultConvert}`);
            if (resultConvert.success && resultConvert.data !== null) {
                console.log(resultConvert);
                return {
                    success: resultConvert.success,
                    message: resultConvert.message,
                    data: resultConvert.data
                };
            } else {
                return {
                    success: resultConvert.success,
                    message: resultConvert.message || 'Convert error',
                    data: resultConvert.data
                };
            }
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || error.message || 'Une erreur s\'est produite lors de la conversion.'
            };
        } finally {
            setIsLoadingConvertCurrency(false);
        }
    };

    const fetchTcs = async (): Promise<void> => {
        const url = `${BASE_URL}/tcs/latest`;
        console.log(url);
        setIsLoading(true);
        try {
            const response = await axios.get<ApiResponse<TcsModel[]>>(url, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const apiResponse: ApiResponse<TcsModel[]> = response.data;

            if (apiResponse.success && Array.isArray(apiResponse.data)) {
                setTerms(apiResponse.data);
            }

        } catch (error: any) {
            console.log('Erreur lors de la récupération des terms & conditions:', error);
            throw new Error(error.message);
        }finally {
            setIsLoading(false);
        }
    };

    const createOffer = async (offerData: Omit<Offer, 'id' | 'createdAt' | 'status'>) => {
        const header = {
            headers: {
                Token: userToken,
                'Content-Type': 'application/json',
            },
        };
        try {
            const response = await axios.post(`${BASE_URL}/offer/new`, offerData, header);
            setOffers(prev => [...prev, {
                ...response.data,
                createdAt: new Date(response.data.createdAt)
            }]);
        } catch (error) {
            // Gestion d'erreur
            console.error('Error post offer:', error);
        }
    };

    const fetchOffers = async () => {
        const header = {
            headers: {
                Token: userToken,
                'Content-Type': 'application/json',
            },
        };
        try {
            const response = await axios.get(`${BASE_URL}/offer/details`, header);
            setOffers(response.data.map((offer: Offer) => ({
                ...offer,
                createdAt: new Date(offer.createdAt)
            })));
        } catch (error) {
            // Gestion d'erreur
            console.error('Error fetching offers:', error);
        }
    };

    // AuthContext.tsx
    const fetchMatchedTradesAndDiscussions = async () => {
        const header = {
            headers: {
                Token: userToken,
                'Content-Type': 'application/json',
            },
        };
        try {
            const response = await axios.get(`${BASE_URL}/trade`, header);
            setOffers(response.data.map((offer: Offer) => ({
                ...offer,
                createdAt: new Date(offer.createdAt),
                matchedUsers: offer.matchedUsers
            })));
        } catch (error) {
            console.error('Error fetching matched trades:', error);
        }
    };

    return (
        <AuthContext.Provider value={{ login, logout, isLoading, userToken, userInfo, register, otpVerify, resendOtp,
            changePassword, forgotPassword, updateDocuments, googleAuth, facebookAuth,
            getConvertCurrency, isLoadingConvertCurrency, currencyData, onSelectCurrency,
            fromCurrency, toCurrency, terms, offers, createOffer, fetchOffers, conversionData, setConversionData, fetchMatchedTradesAndDiscussions
        }}>
            {children}
        </AuthContext.Provider>
    );
};


export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("AuthContext doit être utilisé dans un AppProvider");
    }
    return context;
};
