import { useState } from "react"

function AddTodoForm(props)
{

  const activityARR = props.activityARR
  const setactivityArr =props.setactivityArr

  const[newactivity,setNewactivity] = useState("")

  function handlechange(evt)
  {
    setNewactivity(evt.target.value)
  }

  function addActivity()
  {

    setactivityArr([...activityARR,{id:activityARR.length+1,activity:newactivity}])
    setNewactivity("")
  }

    return(

         <div className="flex flex-col gap-3">
                <h1 className="text-2xl font-medium">Manage Activities</h1>
                <div>
                   <input value={newactivity} onChange={handlechange} type="text" className="border border-black bg-transparent p-1" placeholder="Next Activity?"/>
                   <button onClick={addActivity} className="border border-black bg-black text-white p-1 ">Add</button>
                </div>
            </div>
    )
}



export default AddTodoForm