
import { createSlice } from "@reduxjs/toolkit"
import { act } from "react"


const toDoSlice =  createSlice({
    name : "Todos",
    initialState :{
        items : JSON.parse(localStorage.getItem("tasks")) || []    
    },
    reducers : {
       addTask : (state , action) =>{
        console.log(action.payload);
        
        const newTask = {
            id : state.items.length,
            value : 0,
            task : action.payload,
        }
        state.items.push (newTask);
        localStorage.setItem("tasks", JSON.stringify(state.items))
        console.log(state.items);
        
       },
       removeTask : (state , action)=>{
        const remainingTasks = state.items.filter(a => a.id !== action.payload)
        state.items= remainingTasks;
        localStorage.setItem("tasks", JSON.stringify(state.items))
       },   
       increament : (state , action)=>{
        let id =  action.payload.id;        
         const task = state.items.find(item => item.id == id);
         
         if (task){
            task.value++;
            localStorage.setItem("tasks",JSON.stringify(state.items))
         }
       },
       decreament : (state , action)=>{
        const id = action.payload.id;
        const task = state.items.find(item => item.id == id);
        
        if (task){
            task.value--;
            localStorage.setItem("tasks", JSON.stringify(state.items))
        }
       },
       resetItems : (state , action) =>{
           state.items.map((item)=>{
            item.value =0;
           })
           localStorage.setItem("taska", JSON.stringify(state.items))
       },
       editTask : (state , action) =>{
          const { id, task } = action.payload;
        console.log(id);
        
    const item = state.items.find(item => item.id === id);

    if (item) {
        item.task = task;
        localStorage.setItem("tasks", JSON.stringify(state.items));
    }
       }
    } 
})
export const {addTask  ,removeTask , increament , decreament , resetItems , editTask} = toDoSlice.actions
export default toDoSlice.reducer