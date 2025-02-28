import React, {createContext, useEffect, useState, ReactNode, useContext} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios, {AxiosRequestConfig} from "axios";
import {User} from "../models/userModel";
import {ApiResponse} from "../models/apiResponse";
import * as WebBrowser from 'expo-web-browser';
import * as Linking from "expo-linking";
import { BASE_URL } from '@env';
import {Convert, ConvertResponse} from "../models/convertModel";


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
        const header = {
            headers: {
                Token: userToken,
                'Content-Type': 'application/json',
            },
        };
        axios.post(`${BASE_URL}/logout`, {}, header)
            .then((res) => {
                const userData = res.data;
                console.log(userData);
                setUserToken(null);
                AsyncStorage.removeItem("userInfo");
                AsyncStorage.removeItem("userToken");
                AsyncStorage.removeItem("ratesTimeSeriesData");
                AsyncStorage.removeItem("currencyData");
            })
            .catch((e) => {
                console.log(`Otp error ${e}`);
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
            } else {
                console.log("Aucun utilisateur trouvé.");
            }
            //logout();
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

    return (
        <AuthContext.Provider value={{ login, logout, isLoading, userToken, userInfo, register, otpVerify, resendOtp,
            changePassword, forgotPassword, updateDocuments, googleAuth, facebookAuth,
            getConvertCurrency, isLoadingConvertCurrency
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
