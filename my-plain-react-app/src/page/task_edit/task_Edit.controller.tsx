import React from "react";
import TaskEdit from "./task_Edit.tsx";
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from "react-router";
import {Get, Edit} from "../../service/request.tsx";
import { BROWSER_ROUTES, API_PATHS } from "../../assets/constants.js";

function TaskAddController() {
    const [formData, setFormData] = useState({});
    const location = useLocation();
    const navigate = useNavigate();
    const inputField = useRef(null);
    useEffect(() => {
        Get("/task", location.state.id)
          .then((response) => {
            updateState(response[0]);
          })
          .catch((error) => console.error("Error in fetching users:", error));
          inputField.current.focus();
      }, []);
    const updateState = (obj)=>{
        setFormData({...formData, ...obj});
    }
    const UpdateData = async (event)=>{
        event.preventDefault();
        try {
            let payload = {
                "name": formData?.name,
                "description": formData?.description,
                "id" : location.state.id,
                "status": formData?.status
            }
            await Edit(API_PATHS.TASKS, payload);
            navigate(BROWSER_ROUTES.TASK_MANAGER_LIST);
        } catch (error) {
            console.error("Error in Edit request:", error.data);
        }
        
    }
    return(
        <TaskEdit inputField={inputField} formData={formData} updateState={updateState} UpdateData={UpdateData}/>
    )
}
export default TaskAddController;