import React from "react";
import { useNavigate, useLocation } from "react-router";

function HeaderNav({buttonName, buttonLogo}:{buttonName: string, buttonLogo: any}) {
    const pathname = useLocation().pathname;
    const navigate = useNavigate();
    return(
        <div className={pathname=='/list'? "navLink activeButton":'navLink'} onClick={()=>navigate('/list')}>
            {buttonLogo}
            <span className="font10px">{buttonName}</span>
        </div>
    )
}

export default HeaderNav;