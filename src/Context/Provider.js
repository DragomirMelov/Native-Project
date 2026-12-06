import React, { createContext, useState } from 'react';
import { authApi } from '../api';
import { Alert } from 'react-native';
import useSecureState from '../hook/useSecureState'; // 👈 Import your hook

export const ValueContext = createContext();
const Provider = ({children}) => {
    const [data,setData] = useState()
        const [auth,setAuth] = useState(true)
    const [token, setToken] = useSecureState('authToken', null); 

   async function AuthRegis(email,password,name){
        console.log("AUTH REgister")
                try{
            const result = await authApi.register(email,password,name)
            setToken(result.access_token || result.token); 
            console.log(token)
            setData(result)
            console.log(data)

                   }catch(error){
              console.log("Грешка от Supabase:", error.response?.data || error.message);
            console.error(`Reg failed`, error);
            const errorMessage = error.response?.data?.message || error.message || "Something went wrong"; 
             Alert.alert("Registration Error", errorMessage);
            throw new Error(errorMessage);

        }

    }
    async function Login(email,password) {
            try{
            const result = await authApi.login(email,password)
            setToken(result.access_token || result.token); 
            setData(result.data)
            }catch(error){
              console.log("Грешка от Supabase:", error.response?.data || error.message);
            console.error(`Reg failed`, error);
            const errorMessage = error.response?.data?.message || error.message || "Something went wrong"; 
             Alert.alert("Registration Error", errorMessage);
            throw new Error(errorMessage);

        }
    }
    return (
            <ValueContext.Provider value={{data,auth,AuthRegis,Login}}>
                {children}
            </ValueContext.Provider>
    );
}


export default Provider;
