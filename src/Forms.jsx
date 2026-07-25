import React, { useState } from 'react'

const Forms = () => {
    const[name,setname]=useState("")
    const [userName,setuserName]=useState()

    const Handling=(event)=>{
        setname(event.target.value)
        console.log(name)
    }

    const Handling2=(event)=>{
        event.preventDefault();
        setuserName(name)
        
    }

  return (
    <form onSubmit={Handling2}> 
    <div className='form'>
        <div className='InputField'>
            <h1>hello,{userName}</h1>
        <input type='text' className='InputFlied' placeholder='enter a name' onChange={Handling}/>
        <br/>
        <br/>
        <button className='Button' type='submit' >submit</button>
        </div>
    </div>
    </form>
  )
}
export default Forms