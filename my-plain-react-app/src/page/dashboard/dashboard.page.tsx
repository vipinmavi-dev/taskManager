import React, {useEffect} from "react";
import ServiceCard from "../../compononts/serviceCard/serviceCard.tsx";
import { CheckSquare, BookOpen, Calendar } from "lucide-react";
import "./style.css";
// import TaskList from "../task_list/task_list.tsx";
// import TaskAdd from "../task_add/task_add.tsx";
// import AppRoutes from "../../appRoutes.js";

function Dashboard({ServiceCardsDataFrom, RedirectOnPage}) {
    return (
        <main className="dashboardBody">
            <header className="PageTitle">          
                <h2>Productivity Hub</h2>
                <h5>Choose a tool to get started</h5>
            </header>
            <section className="navigationServiceCards">
                {
                    ServiceCardsDataFrom?.map(cardData => 
                        <ServiceCard RedirectOnPage={RedirectOnPage} key={cardData.title} {...cardData}/>
                    )
                }
            </section>
        </main>
    )
}

export default Dashboard;