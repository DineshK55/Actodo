//import { useState } from "react"
import TodoItem from "./Components/TodoItem"

function TodoList(props)
{

  const activityARR = props.activityARR
  const setactivityArr =props.setactivityArr
    
    return(

        <div className="bg-[#BDB4EA] border rounded-md p-2 flex-grow mt-2"> 
                <h1 className="text-2xl font-medium">Todays Activities</h1>
                
                {activityARR.length===0?<p>You haven't added any activity yet</p>:""}
                {
                    activityARR.map(function(item,index)
                {
                    return <TodoItem id={item.id} item={item} index={index} activityARR={activityARR} setactivityArr={setactivityArr}/>
                })
                }

                
            </div>
    )
}

export default TodoList