import TodoList from "../TodoList"
import AddTodoForm from "./AddTodoForm"
import { useState } from "react"


function TodoContainer()
{

const[activityARR,setactivityArr] = useState(
        [
            {
                id:1,
                activity:"Go for a walk"
            },
            {
                id:2,
                activity:"Have a breakfast"
            },
            {
                id:3,
                activity:"Take a shower"
            },
        ]
    )

    return(
         <div>
          
          <div className="flex gap-5 flex-wrap"> 

          <AddTodoForm activityARR={activityARR} setactivityArr={setactivityArr}/>
          <TodoList activityARR={activityARR} setactivityArr={setactivityArr}/>
            
           </div>
        </div>
    )
}


export default TodoContainer