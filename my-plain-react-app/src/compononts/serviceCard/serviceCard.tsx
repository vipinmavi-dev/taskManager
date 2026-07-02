import React from "react";
import "./serviceCard.css";

type ServiceCardType = {
    title:string, 
    subTitle:string,
    bgColorCont: string,
    bgColorLogo: string,
    logo:React.ReactNode,
    redirectPath: string,
    RedirectOnPage: (path:string) => void
}

function ServiceCard({title, subTitle, logo, bgColorLogo, bgColorCont, redirectPath, RedirectOnPage}: ServiceCardType) {
    return(
        <div className="ServiceCard" style={{
                backgroundColor: bgColorCont,
                ":hover": {backgroundColor: "red"}
            }}>
            <div className="logoStyle" style={
                    { backgroundColor:  bgColorLogo
                    }}>
                    {logo}
            </div>
            <h3>{title}</h3>
            <p>{subTitle}</p>
            <button type="button" onClick={()=>RedirectOnPage(redirectPath)}>Open Now <span>&rarr;</span></button>
        </div>
    )
}

export default ServiceCard;