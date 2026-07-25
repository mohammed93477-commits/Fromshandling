import React, { useEffect, useState } from 'react'

const Fetch = () => {
    const [data,setdata]=useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res)=>res.json())
        .then((dat)=>{setdata(dat)
            console.log(data)
        })
        .catch((err)=>console.log("something is wrong in api" ,err))

    },[data])

  return (
    <div>
        <h1>Post lists:</h1>
        {
            data.map((posts)=>{
               return( <div >
                    <h1>{posts.userId}</h1>
                    <h1>{posts.title}</h1>
                    <h1>{posts.body}</h1>
                </div>)
            })
        }

    </div>
  )
}

export default Fetch