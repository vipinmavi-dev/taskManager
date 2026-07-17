import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data: [],
    loading: false,
    error: null,
}
const mySelf = createSlice({
    name: 'saveMySelf',
    initialState,
    reducers :{
        setMySelf:(state, action)=>{
            state.data = action.payload;
        }
    }
})
export const {setMySelf} = mySelf.actions;
export default mySelf.reducer;