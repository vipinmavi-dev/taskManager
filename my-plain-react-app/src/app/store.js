import { configureStore } from "@reduxjs/toolkit";
import saveAPIdata from "../page/task_list/redux/saveApiData.ts";
import mySelf from "../page/dashboard/redux/saveMySelf.tsx";
import {stateName} from "../assets/constants";

export const store = configureStore({
    reducer: {
        [stateName.TASK_LIST]:saveAPIdata,
        [stateName.MY_SELF]:mySelf,
    },
})

export type RootState = ReturnType<typeof store.getState>
export type appDispatch = typeof store.dispatch;