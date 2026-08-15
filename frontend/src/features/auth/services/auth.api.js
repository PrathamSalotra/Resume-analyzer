import axios from "axios"

const api = axios.create({//using this constant we can create the repetitive code less as u can see in the login,logout,get-me functions.
    baseURL:"http://localhost:3000",
    withCredentials:true
})

export async function register({username,email,password}){
    try{
        const response = await axios.post("http://localhost:3000/api/auth/register", 
            {username,email,password},
            {
                withCredentials: true //this give axois access to the server to set something inside the cookie, as axios by default doesnt give the access of the backend for cookies.
            }
        )
        return response.data
    }catch(err){
        console.log(err)
    }
}

export async function login({email,password}) {
    try{
        const response = await api.post("/api/auth/login",{email,password})
        return response.data
    }catch(err){
        console.log(err)
    }
}

export async function logout(){
    try {
        const response = await api.get("/api/auth/logout",)
        return response.data
    } catch (err) {
        console.log(err)
    }
}

export async function getme(){
    try {
        const response = await api.get("/api/auth/get-me",)
        return response.data
    } catch (err) {
        console.log(err)
    }
}