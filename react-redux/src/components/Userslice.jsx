import { createSlice } from '@reduxjs/toolkit';

const initialState = ['Raja', 'Ram', 'John'];

const userSlices = createSlice({
    name: 'userlist',
    initialState,
    reducers: {
        addUser(state, action) {
            state.push(action.payload);
        },
        deleteUser(state,action){
            const deleteIndex=action.payload;
            return state.filter((name,index)=>index !== deleteIndex)
        }
    }
});

export const { addUser,deleteUser } = userSlices.actions;
export default userSlices.reducer;