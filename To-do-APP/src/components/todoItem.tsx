import {Trash} from "lucide-react";

type TodoItemProps ={
    text:string;
    onDelete:()=>void;
}

function TodoItem({text, onDelete}:TodoItemProps) {
  return (
     <li className="flex items-center justify-center gap-4 border-b border-gray-200 py-3">
         <label className="flex flex-1 cursor-pointer items-start gap-3">
          <input type="checkbox" className="mt-=1.5 h-3 w-3.5"/>
          <span className="text-gray-600">{text}</span>
         </label>

         <button  onClick={onDelete} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-red-500 hover:bg-red-50">
            <Trash size={18}/>
         </button>
    </li>
    
  );
}

export default TodoItem;