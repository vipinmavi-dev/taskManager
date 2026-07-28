import Login from "./login.tsx";
import { useEffect, useState} from 'react';
import { useNavigate } from "react-router";
import { Get, Post } from "../../service/request.tsx";
import { toast } from 'react-toastify';
import { BROWSER_ROUTES, API_PATHS } from "../../assets/constants.js";
import {guestLogin} from "../../service/authServices.tsx";

function LoginController() {
    type User = {
        username?: string,
        id?: string,
        email?: string,
        password?: string
    }

    const navigate = useNavigate();
    const [user, setUser] = useState<User>({});
    useEffect(()=>{
        const match = document.cookie.match(/token=([^;]+)/);
        let token = match?.[1];
        if(token){
            navigate(BROWSER_ROUTES.DASHBOARD);
        }
    },[user]);
    
    const stateUpdate = (obj:Partial<User>)=>{
        setUser({...user, ...obj});
    }
    // const GuestLogin = async ()=>{
    //     try {
    //         const loginGuestResponse = await Get(API_PATHS.GUEST_LOGIN);
    //     if(loginGuestResponse.status === 200){
    //         localStorage.setItem("login", "true");
    //         localStorage.setItem("guestLogin", "true");
    //         localStorage.setItem("guestModelShow", "true");
    //         navigate(BROWSER_ROUTES.DASHBOARD);
    //     }
    //     setUser({ "username":"Guest", "id":`guest_ ${Math.random().toString(36).substr(2, 9)}` });
    //     } catch (error) {
    //         // TODO: Need to handle error 
    //         throw error;
    //     }
    // }
    const loginWithCredential = async (event)=>{
        try {
            event.preventDefault();
            let res = await Post(API_PATHS.LOGIN, {
                "email" : user.email,
                "password": user.password
                }
            );
            
            if(!res.ok){
                toast.error("Something went wrong, Please try again later");
            }else {
                localStorage.setItem("login","true");
                localStorage.setItem("guestLogin","false");
                localStorage.setItem("guestModelShow","false");
                navigate(BROWSER_ROUTES.DASHBOARD);
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong, Please try again later");
        }
    }
    const googleSSOLogin = async ()=>{
        const url = `${process.env.REACT_APP_API_URL+API_PATHS.SSO_LOGIN}`
        window.location.href = url;
    }
    return(
        <Login GuestLoginAction={guestLogin} navigate={navigate} stateUpdate={stateUpdate} user={user} loginWithCredential={loginWithCredential}>
            <button onClick={()=>googleSSOLogin()}>Login With Google</button>
        </Login>
    )
}

export default LoginController;