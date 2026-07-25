// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
// import Sample from './Sample'
// import Likes from './Likes'
// import Events from './Events'
// import Events1 from './Events1'
// import Condition from './Condition'
// import DarkMode from './DarkMode'
// import List from './List'
// import Forms from './Forms'
// import Effect from './Effect'
// import Timer from './Timer'
import Fetch from './Fetch'

function App() {
  // const[show,setshow]=useState(false)
  //  const products=[{id:1,brand:"vivo",price:"24000",category:"mobiles"},
  //       {id:2,brand:"redmi",price:"30000",category:"mobiles"},
  //       {id:3,brand:"realme",price:"26000",category:"mobiles"},
  //       {id:4,brand:"oppo",price:"20000",category:"mobiles"},
  //       {id:5,brand:"apple",price:"150000",category:"mobiles"},
  //       {id:6,brand:"nokia",price:"11000",category:"mobiles"},
  //  ]

  return (
    <div>
    {/* // <div className="products"> */}
      {/* <Sample/> */}
      {/* <Likes/> */}
      {/* <Events/> */}
      {/* <Events1/> */}
      {/* <Condition/> */}
      {/* <DarkMode/> */}
      {/* <List/> */}
      {/* { products.map((product)=>
          <List key={product.id} brand={product.brand} price={product.price} category={product.category}/>

        
        )
      } */}
      {/* <Forms/> */}
      {/* <Effect/> */}
      {/* <button onClick={()=>setshow(!show)}>{show?"start count":"stop count" }</button>
      {show && <Timer/>}  */}
      <Fetch/>

    </div>
      
)
}
export default App