import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, resetItems } from "../redux/slice";

function Navbar() {
    const selecter = useSelector(state =>state.todo.items);
    let value = selecter.filter(pre=>pre.value >0 ? pre.value : pre.value).length;

    const [time , setTime] =useState(new Date());
    const [task ,setTask] = useState("");
    const dispatch = useDispatch();

    useEffect(()=>{
      const interval=  setInterval(()=>{
            setTime(new Date());
        },1000)
           return () => clearInterval(interval); 
    },[])
    const handleSubmit = (e) =>{
        e.preventDefault();
       dispatch(addTask(task));
       setTask("")
    }
    return ( 
        <nav className="flex mt-4">
            <h2 className="ml-2 font-semibold">Navbar</h2>
            <span className="bg-gray-500 rounded-md ml-1 w-14 h-8 text-center  text-white">{value}active</span>
            <span className="bg-gray-500 rounded-md ml-1 w-14 h-8  text-center text-white">{selecter.length}Total</span>
            <form onSubmit={handleSubmit}>
                <input className="border-2 focus:border-blue-500 border-blue-500 ml-2 rounded-sm" type="text" placeholder="Search..."  value={task} onChange={(e)=>setTask(e.target.value)}/>
                <button  className="bg-blue-500 w-16 h-10 ml-2 rounded-md" type="submit">Add Task</button>
            </form>
            <button onClick={()=>dispatch(resetItems())} className="bg-red-500 w-60 h-8 text-center  text-white rounded-md ml-4" >Reset Number of active task</button>
            <span className="bg-red-500 w-120 h-8 text-center  text-white rounded-md ml-4">{time.toDateString()} {time.toTimeString()}</span>
        </nav>
    );
}
export default Navbar;