import {Trash} from "lucide-react";
import {useState} from "react";
type TodoItemProps ={
    text:string;
    onDelete:()=>void;
}

function TodoItem({text, onDelete}:TodoItemProps) {

    const [isCompleted, setIsCompleted] = useState(false);

  return (
     <li className="flex items-center justify-center gap-4 border-b border-gray-200 py-3">
         <label className="flex flex-1 cursor-pointer items-center gap-3">
          <input type="checkbox"
          checked={isCompleted}
          onChange ={(e) => setIsCompleted(e.target.checked)}
          className="mt=-1.5 h-3 w-3.5"/>
          <span className={`text-gray-600 ${isCompleted ? "line-through": "" }`}>{text}</span>
         </label>

         <button  onClick={onDelete} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-red-500 hover:bg-red-50">
            <Trash size={18}/>
         </button>
    </li>
    
  );
}

export default TodoItem;