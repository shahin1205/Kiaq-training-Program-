import { createSlice } from "@reduxjs/toolkit";

const taskSlice=createSlice({
    name: "task",
    initialState:{
        users:[],
        filteredUser:[]
    },

    reducers:{
        addTask(state,action){
            console.log(action.payload);
            state.users.push(action.payload)
        },

        filterTask(state,action){

            const searchName=action.payload.toLowerCase().trim();
        
            if(searchName===""){
                state.filteredUser=[...state.users]
                
                return
            }
            state.filteredUser= state.users.filter((user)=>
               user.name.toLowerCase().includes(searchName)
            );

            console.log(state.filteredUser)
        },
        removeTask(state,action){

            state.users=state.users.filter((user)=>user.id!==action.payload);
            state.filteredUser=state.users
        }
    }
})

export default taskSlice.reducer;
export let {addTask,removeTask,filterTask}=taskSlice.actions