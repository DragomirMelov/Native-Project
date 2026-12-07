import React, { createContext } from 'react';
import { authApi } from '../api';
import { Alert } from 'react-native';
import useSecureState from '../hook/useSecureState'; 
import * as SecureStore from 'expo-secure-store'; 

export const ValueContext = createContext();

const Provider = ({children}) => {
    // ✅ 1. Save Token and User Data securely using your hook
    const [token, setToken] = useSecureState('authToken', null);
    const [userData, setUserData] = useSecureState('userData', null);

    // ✅ 2. Derived auth state (true if token exists, false if null)
    const auth = !!token; 

    async function AuthRegis(email, password, name) {
        try {
            const result = await authApi.register(email, password, name);
            
            // Save both token and the extra information (user data)
            setToken(result.access_token || result.token); 
            setUserData(result.user); 
            
        } catch(error) {
            const errorMessage = error.response?.data?.message || error.message || "Something went wrong"; 
            Alert.alert("Registration Error", errorMessage);
            throw new Error(errorMessage);
        }
    }

    async function Login(email, password) {
        try {
            const result = await authApi.login(email, password);
            
            // Save both token and user data
            setToken(result.access_token || result.token); 
            setUserData(result.user);
            
        } catch(error) {
            const errorMessage = error.response?.data?.message || error.message || "Something went wrong"; 
            Alert.alert("Login Error", errorMessage);
            throw new Error(errorMessage);
        }
    }

    // ✅ 3. Clean Logout Function
    const Logout = async () => {
        try {
            // Because your custom hook ignores `null` (preventing it from saving the text "null"), 
            // we must manually force delete the keys from SecureStore.
            await SecureStore.deleteItemAsync('authToken');
            await SecureStore.deleteItemAsync('userData');
            
            // Clear the React state so the UI updates immediately
            setToken(null);
            setUserData(null);
        } catch (error) {
            console.error("Error during logout", error);
        }
    }

    return (
        <ValueContext.Provider value={{ token, userData, auth, AuthRegis, Login, Logout }}>
            {children}
        </ValueContext.Provider>
    );
}

export default Provider;