import React, {useEffect} from "react";
import { useNavigate } from "react-router";
import DashboardPage from "./dashboard.page.tsx";
import { ServiceCardsDataFrom } from "../../assets/constants.js";

function DashboardController() {
    const navigate = useNavigate();
    // let's delete it after some time
    // const tileData = [
    //     {
    //         title: 'Task Manager',
    //         description: 'Manage your tasks and track progress',
    //         child: <span className="icon-wrapper">
    //                     <Checkmark style={{color:"white", width: 40}} />
    //                 </span>,
    //         onclick: ()=>{navigate('/list')}
    //     },
    //     {
    //         title: 'Vocablary',
    //         description: 'Look up word definitions and meanings',
    //         child: <span className="icon-wrapper1">
    //                     <BookIcon style={{color:"white", width: 40}}/>
    //                 </span>,
    //         onclick: ()=>{navigate('/vocablary')}
    //     },
    //     {
    //         title: 'Timetable',
    //         description: 'View and manage your schedule',
    //         child: <span className="icon-wrapper2">
    //                     <CalenderIcone style={{color:"white", width: 40}}/>,
    //                 </span>,
    //         onclick: ()=>{navigate('/timetable')}
    //     }
    // ]
    const RedirectOnPage = (path:string) => {
        navigate(path);
    }
    return(
        <DashboardPage RedirectOnPage={RedirectOnPage} ServiceCardsDataFrom={ServiceCardsDataFrom}/>
    )
}
export default DashboardController;