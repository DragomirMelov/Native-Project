import axios from "axios";
import * as SecureStore from 'expo-secure-store';



const base = axios.create({
    baseURL: process.env.EXPO_PUBLIC_SUPABASE_URL,
    headers: {
        'apikey': process.env.EXPO_PUBLIC_SUPABASE_KEY,
        'Content-Type': 'application/json'
    }
});

const attachToken = async (config) => {
    try {
        // Read the token saved by your custom useSecureState hook
        const storedToken = await SecureStore.getItemAsync('authToken');
        if (storedToken) {
            // Your hook saves it as a JSON string, so we parse it
            const cleanToken = JSON.parse(storedToken);
            config.headers.Authorization = `Bearer ${cleanToken}`;
        }
    } catch (error) {
        console.error("Error reading token from SecureStore", error);
    }
    return config;
};


export const api = axios.create({
    ...base.defaults,
    baseURL: `${base.defaults.baseURL}/rest/v1`
})

api.interceptors.request.use(attachToken, (error) => Promise.reject(error));

export const auth = axios.create({
    ...base.defaults,
    baseURL: `${base.defaults.baseURL}/auth/v1`
})
export const storage = axios.create({
    ...base.defaults,
    baseURL: `${base.defaults.baseURL}/storage/v1`
})
storage.interceptors.request.use(attachToken, (error) => Promise.reject(error));
