import { auth } from "./api"

export const register = async (email,password,name) =>{
   const result = await auth.post(`/signup`,{
        email,
        password,
         data: {
             display_name: name 
        }
    })
    console.log("results")
    return result.data;
}

export const login = async (email,password) =>{
    const result = await auth.post(`/token?grant_type=password`,{
        email,
        password,
    })
    console.log(result)
    return result.data;
} 