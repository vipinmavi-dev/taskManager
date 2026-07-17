import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { Home, CheckSquare, BookOpen, Calendar } from "lucide-react";
import "./header.css";
import { Delete } from "../../service/request.tsx";
import { API_PATHS, BROWSER_ROUTES } from "../../assets/constants";
import { toast } from 'react-toastify';
import { useSelector } from "react-redux";
import { stateName } from "../../assets/constants.js";

function Header() {
    const mySelf = useSelector((state) => state?.[stateName.MY_SELF]?.data);
    const navigate = useNavigate();
    const pathname = useLocation().pathname;
    const name = mySelf?.name?.split(" ")[0] || "Guest";
    const loginStatus = mySelf?.login;
    
    const logout = async () => {
        try {
            if(loginStatus){
                const APIresponse = await Delete(API_PATHS.AUTH);
                if (APIresponse.ok) {
                    localStorage.setItem("login", "false");
                    navigate(`${BROWSER_ROUTES.LOGIN}`);
                }
            }else{
                navigate(`${BROWSER_ROUTES.LOGIN}`);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };
    
    return(
        <header className="commonPageHeader">
                <div onClick={()=>navigate('/')} className='headerLogo' >
                    <Home/>
                    <span className="font18px">Productivity Hub</span>
                </div>
                <nav>
                    <div className={pathname=='/list'? "navLink activeButton":'navLink'} onClick={()=>navigate('/list')}>
                        <CheckSquare/>
                        <span className="font10px">Task Manager</span>
                    </div>
                    <div className={pathname=='/vocablary'? "navLink activeButton":'navLink'}  onClick={()=>navigate('/vocablary')}>
                        <BookOpen/>
                        <span className="font10px">Voacablry</span>
                    </div>
                    <div className={pathname=='/timetable'? "navLink activeButton":'navLink'} onClick={()=>navigate('/timetable')}>
                        <Calendar/>
                        <span className="font10px">Time Table</span>
                    </div>
                    <div className={pathname=='/timetable'? "navLink activeButton":'navLink'}>
                        <span>{name.charAt(0).toUpperCase() + name.slice(1)},</span>
                        <button onClick={()=> logout()}>
                        <span>⎋</span>{loginStatus ? "Logout":"Log In"}</button>
                    </div>
                </nav>
            </header>
    )
}

export default Header;