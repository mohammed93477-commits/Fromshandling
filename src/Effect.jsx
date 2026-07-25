import React,{useEffect, useState}from 'react'

const Effect = () => {
    // useEffect(()=>{
    //     console.log("count Incresed")
    // },[])
    const [count,setcount]=useState(0)
    const [name,setname]=useState("")
      useEffect(()=>{
        console.log("count Incresed")
    },[name,count])
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>setcount(count+1)}>increment</button>

    </div>
  )
}

export default Effect