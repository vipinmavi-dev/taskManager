import React, {useEffect} from "react";
import { useNavigate } from "react-router";
import DashboardPage from "./dashboard.page.tsx";
import { ServiceCardsDataFrom } from "../../assets/constants.js";
import { API_PATHS } from "../../assets/constants.js";
import { Get } from "../../service/request.tsx";
import { useDispatch, useSelector } from "react-redux";
import { setMySelf } from "./redux/saveMySelf.tsx";

function DashboardController() {
    const navigate = useNavigate();
    const mySelf = useSelector((state) => state?.[API_PATHS.MYSELF]?.data);
    const dispatch = useDispatch();
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await Get(API_PATHS.AUTH_ME);
                if (res.ok) {
                    localStorage.setItem("login", "true");
                    localStorage.setItem("guestLogin", "false");
                    localStorage.setItem("guestModelShow", "false");
                    localStorage.setItem("name", res.data.name);
                    dispatch(setMySelf({...res.data, login: "true"}));
                }else{
                    console.error("User is not authenticated");
                }
            } catch (error) {
                console.error(error);
            }
        };
        checkAuth();
    }, []);
    const RedirectOnPage = (path:string) => {
        navigate(path);
    }
    return(
        <DashboardPage RedirectOnPage={RedirectOnPage} ServiceCardsDataFrom={ServiceCardsDataFrom}/>
    )
}
export default DashboardController;