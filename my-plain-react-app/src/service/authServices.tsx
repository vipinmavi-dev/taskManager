import { Get} from "../service/request.tsx";
import { API_PATHS, BROWSER_ROUTES } from "../assets/constants.js";


export const guestLogin = async (stateUpdate, navigate)=>{
    try {
        const loginGuestResponse = await Get(API_PATHS.GUEST_LOGIN);
    if(loginGuestResponse.status === 200){
        let randomUniqureId = Math.random().toString(36).substr(2, 9);
        stateUpdate({ "username":`Guest_${randomUniqureId}`, "id":`guest_ ${randomUniqureId}` });
        localStorage.setItem("login", "true");
        localStorage.setItem("guestLogin", "true");
        localStorage.setItem("guestModelShow", "true");
        localStorage.setItem("name", `Guest_${randomUniqureId}`);
        navigate(BROWSER_ROUTES.DASHBOARD);
    }else {
        throw new Error("Guest login failed");
    }
    } catch (error) {
        console.error("Guest Login Error:", error);
        throw error;
    }
}