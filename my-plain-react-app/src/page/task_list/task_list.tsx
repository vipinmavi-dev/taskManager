import React from "react";
import style from '../../assets/style/task_list.module.css';
import GuestWarningPopUp from "../../compononts/model/GuestWarning.tsx";
import TaskCard from "../../compononts/task_card.tsx";
import type { NavigateFunction } from "react-router";
import { API_PATHS, stateName } from "../../assets/constants.js";

type TaskListType = {
    deleteItem: (number)=>void,
    tasks : any[], 
    updateTask : (value:any)=>void, 
    navigate : NavigateFunction, 
    logout : ()=>void, 
    setSelectedList: React.Dispatch<React.SetStateAction<string>>, 
    selectedList: string, 
    pageState: any,
    updateState : (obj:any)=>void,
}
function TaskList({ deleteItem, tasks, updateTask, navigate, logout, setSelectedList, selectedList, pageState, updateState }: TaskListType) {
    return (
        <div className={style.container}>
            {pageState.showWarning && <GuestWarningPopUp updateState={updateState}/>}
            <div className={style.sub_container}>
                <div className={style.pageTitle}>
                    <div className={style.pageTitle_left}>
                        <h1 className={style.pageHeading}>Task Manager</h1>
                        <p className={style.pageSubHeading}>Track and manage your work tasks efficiently</p>
                    </div>
                    <div className={style.pageTitle_right}>
                        <button onClick={() => navigate("../"+API_PATHS.ADD)}>
                            <span>+</span>Create task</button>
                        {/* Remove this after word: today date is : 14 july */}
                        {/* <button onClick={() => logout()}>
                            <span>⎋</span>Logout</button> */}
                    </div>
                </div>
                <nav className={style.taskfilter}>
                    <ul className={style.filterUl}>
                        {
                            tasks && tasks[0]?.map(({ status, count }, index) => {
                                if (index == 0) {
                                    return <>
                                        <li onClick={() => setSelectedList("All")} className={`${style.filterLi} ${selectedList === "All" ? style.active : ""}`}>All ({tasks[1].length})</li>
                                        <li onClick={() => setSelectedList(status)} className={`${style.filterLi} ${selectedList === status ? style.active : ""}`} key={index}>{status === "in_progress" ? "in progress" : status} ({count})</li>
                                    </>
                                } else {
                                    return <li onClick={() => setSelectedList(status)} className={`${style.filterLi} ${selectedList === status ? style.active : ""}`} key={index}>{status === "in_progress" ? "in progress" : status} ({count})</li>
                                }

                            })
                        }
                    </ul>
                </nav>
                <div className={style.tasks}>
                    {
                        tasks && tasks[1]?.map((task) => {
                            if (selectedList === "All") {
                                return <TaskCard deleteItem={deleteItem} navigate={navigate} data={task} style={style} updateTask={updateTask} />
                            } else if (task.status === selectedList) {
                                return <TaskCard deleteItem={deleteItem} navigate={navigate} data={task} style={style} updateTask={updateTask} />
                            }
                        })
                    }
                </div>
            </div>
        </div>
    )
}
export default TaskList;