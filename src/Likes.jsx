import { useState } from "react";

const Likes=()=>{
    let [name, setname]=useState("Taher")
    let [age, setage]=useState("20")
    let [Branch, setBranch]=useState("CSE")
    function increment(){
        setname("irfan")
        setage(25)
        setBranch("CSE-c")


        // console.log(count)
    }
    return(
        <div>
            <h1>{name}</h1>
            <h1>{age}</h1>
            <h1>{Branch}</h1>
            <button onClick={increment}>
                change
            </button>
            <button onClick={()=>setage(24)}>
                Age change
            </button>

        </div>

    )
}
export default Likes;