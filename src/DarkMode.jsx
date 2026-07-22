import React,{useState} from 'react'

const DarkMode = () => {
    const [dark,setdark]=useState(false)
    return (
       <div style={{backgroundColor:dark? "black":"white",color:dark? "white":"black"}} className='card-dark'>
        <h1>{dark? "Dark mode":"light Mode"}</h1>
        <button onClick={()=>setdark(!dark)}>
            Darkthem
        </button>

       </div>
    )
}
export default DarkMode
