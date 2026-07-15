import { CheckSquare, BookOpen, Calendar } from "lucide-react";

export const API_PATHS = {
    GUEST_LOGIN: "/auth/guest-login",
    LOGIN: "/auth/login",
    SSO_LOGIN: "/auth/google",

    DASHBOARD: "dashboard",
    TASKS: "/task",
    LIST: "list",
    ADD: "add",
    LOGOUT: "/logout",
    AUTH: "/auth/logout",
    TASK_MANAGER: "taskmanager",
    VOCABLARY: "vocablary",
    TIME_TABLE: "timetable",
};
export const BROWSER_ROUTES = {
    LOGIN: "/login",
    SIGN_UP: "/sign-up",
    DASHBOARD: "/dashboard",
    DASHBOARD_LIST: "/dashboard/list",

    LOGOUT: "/auth/logout",
    TASKS: "/task",
    ADD: "add",
    TASK_MANAGER: "taskmanager",
    VOCABLARY: "vocablary",
    TIME_TABLE: "timetable",
};
export const stateName = {
    taskList : "taskList",
}
export const ServiceCardsDataFrom = [
    {
        title: "Task Manager",
        subTitle: "Manage your tasks and track progress",
        bgColorCont: "rgb(244 247 255)",
        bgColorContHover: "rgb(220 231 254)",
        bgColorLogo: "rgb(36 118 255)",
        logo: <CheckSquare/>,
        redirectPath: API_PATHS.LIST,
    },
    {
        title: "Word Meaning",
        subTitle: "Look up word defination and meanings",
        bgColorCont: "rgb(242 252 246)",
        bgColorContHover: "rgb(216 243 227)",
        bgColorLogo: "rgb(0 179 69)",
        logo: <BookOpen/>,
        redirectPath: API_PATHS.VOCABLARY,
        // onclick: ()=>{navigate('/vocablary')}
    },
    {
        title: "Time Table",
        subTitle: "View and manage your schedule",
        bgColorCont: "rgb(250 244 255)",
        bgColorContHover: "rgb(242 219 255)",
        bgColorLogo: "rgb(156 55 252)",
        logo: <Calendar/>,
        redirectPath: API_PATHS.TIME_TABLE,
        // onclick: ()=>{navigate('/timetable')}
    },
]