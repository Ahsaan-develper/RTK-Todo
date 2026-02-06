
import { useDispatch, useSelector } from "react-redux";
import { decreament, editTask, increament, removeTask } from "../redux/slice";
import { useState } from "react";


export default function Counter (){
    const [value , setValue ]= useState("");
    const [editId , setEditId ]= useState("");
    const selecter = useSelector(state =>state.todo.items);
    const dispatch = useDispatch();
    const handleEdit = (item)=>{        
        setEditId(item.id);
        setValue(item.task)
    }
    const handleSubmitForm = (e) => {
        e.preventDefault();
        dispatch(editTask({id: editId, task : value}))
        setValue("");
        setEditId("");
    }
    return (
        <main className=" ml-3">
          {
            selecter && selecter.map((item)=>{
             return  <div className="mt-4 flex" key={item.id}>
                <button onClick={()=>dispatch(increament(item))} className="bg-gray-600 w-10 h-8 rounded-md">+</button>
                <button onClick={()=>dispatch(decreament(item))} className="bg-gray-600 w-10 h-8 rounded-md">-</button>
                <span className={`w-16 h-6  ml-2 text-center rounded-md text-white ${item.value > 0 ? "bg-blue-500" :item.value < 0 ? "bg-red-500" : "bg-yellow-300"}`} >{item.value}Times</span>
                {
                   editId ===item.id ?(
                        <form onSubmit={handleSubmitForm}>
                    <input className="ml-2 border-2" type="text" placeholder="Enter task" value={value} onChange={(e)=>setValue(e.target.value)} />
                </form>
                    ):(
                        <span  className="ml-2">{item.task}</span>
                    )
                }
                <button onClick={()=>handleEdit(item)} className="bg-gray-500 w-16 h-8 rounded-md text-white ml-4">Edit</button>
                <button onClick={()=>dispatch(removeTask(item.id))} className="bg-red-500 w-20 text-white h-8 rounded-md ml-4">Delete</button>
                </div>
               })
          }
        </main>
    );
}