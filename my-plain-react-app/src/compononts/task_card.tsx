import React from "react";
import SelectStatus from "./selectStatus.tsx";
import { BROWSER_ROUTES } from "../assets/constants.js";

function TaskCard({deleteItem, navigate, updateTask, style, data: { name, description, created_at_formatted, updated_at_formatted, status, id } }) {
    return (
        <div className={style.card}>
            <div className={style.card_left}>
                <span className={`${style.taskStage} ${style[status]}`}>{status == "in_progress" ? "In Progress" : status}</span>
                <p>{name}</p>
                {description ?<span className={style.taskDescription}>{description}</span>:""}
                <br />
                <br />
                <br />

                Status: <SelectStatus style={style} status={status} updateTask={updateTask} id={id} />

                <ul className={style.taskDates}>
                    <li>Created: {created_at_formatted}</li>
                    <li>Updated: {updated_at_formatted}</li>
                </ul>
            </div>
            <div className={style.card_right}>
                <div className={style.kebab_icon} onclick="toggleMenu()">
                    <span onClick={()=> navigate(BROWSER_ROUTES.TASK_EDIT, { state: { id } })}>✏️</span>
                    <span onClick={()=> deleteItem(id)}> 🗑️</span></div>
            </div>
        </div>
    )
}
export default TaskCard;