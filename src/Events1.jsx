import { useState } from "react"
const Events1=()=>{
const [name,setname]=useState("")    

    return(
        <div>
            <label>username</label>
            <input type='text' value={name} onChange={(e)=>setname(e.target.value)}/>
            <p>Name:{name}</p>
        </div>

    )
}
export default Events1