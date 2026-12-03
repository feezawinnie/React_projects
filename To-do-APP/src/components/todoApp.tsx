
import {CirclePlus} from "lucide-react";
import TodoItem from "./todoItem";
import { useState } from "react";
function TodoApp() {
    const [value, setAddvalue] = useState("");
    const[todos, setTodos] = useState([
        "IAmHere",
        "reactjsexample.com",
        "A To do app developed using to consolidate your knowledge about React"
    ]);
    

    function addTodo(newTodo:string){
           setTodos([...todos, newTodo])
           setAddvalue("")

    }

    function deleteTodo(index:number){
        setTodos(todos.filter((_,i)=>i !== index))

    } 

    return (
        <div className="w-full max-w-[530px] items-center bg-white px-8 pb-6 pt-4">
             <h1 className="mb-8 text-center text-8xl font-bold text-gray-200">todos</h1>

             <div className="mb-6 flex items-center rounded-full px-6 py-3 shadow-md">
                <input  value={value} onChange={(e)=>setAddvalue(e.target.value)}type="text" placeholder="Add todo..." className="flex-1 bg-transparent text-gray-600 outline-none placeholder:text-gray-700"/>
                <button onClick={() => addTodo(value)} >
                  <CirclePlus size={22} fill="currentColor" stroke="white" className="text-teal-600"/>
                </button>
             </div>

                <ul>
                    {todos.map((todo, index)=>(
                
                        <TodoItem 
                        key={index} 
                        text={todo}
                        onDelete={() => deleteTodo(index)}/>
                    ))}
                </ul>
        </div>
    )
}
export default TodoApp;