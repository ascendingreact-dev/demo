import axios from "axios"
import { getUserData } from "./storage";

axios.defaults.baseURL="https://identitytoolkit.googleapis.com/v1";
const API_KEY="AIzaSyBJzGWa12UvAI_zYc4UH4fXBU-xvF_vyw0"
const REGISTER_URL=`/accounts:signUp?key=${API_KEY}`;
const LOGIN_URL=`/accounts:signInWithPassword?key=${API_KEY}`
const USER_DETAIL_API=`/accounts:lookup?key=${API_KEY}`
const UPDATE_PROFILE_API=`/accounts:update?key=${API_KEY}`


export const RegisterApi=(formData)=>{
    let data={
        displayName:formData.firstname,
        phoneno:formData.phoneno,
        email:formData.email,
        password:formData.password
        
    }
  return axios.post(REGISTER_URL,data) 
}

export const LoginApi=(formData)=>{
  let data={
      email:formData.email,
      password:formData.password
      
  }
return axios.post(LOGIN_URL,data) 
}


export const UserDetailApi=()=>{
  let data={idToken:getUserData()}
 return axios.post(USER_DETAIL_API,data)
}

// export const UpdateProfile=()=>{
//   let data={idToken:getUserData()}
//   return axios.post(UPDATE_PROFILE_API,data)
// }
export const UpdateProfile = (userData) => {
  let data = {
    idToken: getUserData(), 
    displayName: userData.fullName, 
    password: userData.password, 
    photoUrl: userData.photoUrl 
  };
  
  return axios.post(UPDATE_PROFILE_API, data);
};

