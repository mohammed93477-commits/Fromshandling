import React from 'react'

const List =({brand,price,category})=>{


    return(
        <div className="background-card">
            <h1>brand</h1>
            <h1>price</h1>
            <h1>category</h1>
        </div>
    )
}
export default List

// const List = () => {
//     // const products=["electronics","mobiles","clothes","laptops",]
//     const products=[{brand:"vivo",price:"24000",category:"mobiles"},
//         {brand:"redmi",price:"30000",category:"mobiles"},
//         {brand:"realme",price:"26000",category:"mobiles"},
//         {brand:"oppo",price:"20000",category:"mobiles"},
//         {brand:"apple",price:"150000",category:"mobiles"},
//         {brand:"nokia",price:"11000",category:"mobiles"},
        
//     ]
//   return (
//     <div className="background-card">
//         {
//             // products.map((products)=> 
//             <div className="item3">
//                 <h1>{products.brand}</h1>
//                 <h1>{products.price}</h1>
//                 <h1>{products.category}</h1>
//             </div>
                
//             <div className="item3">
//                 <h1>{products.brand}</h1>
//                 <h1>{products.price}</h1>
//                 <h1>{products.category}</h1>
//             </div>

//             <div className="item3">
//                 <h1>{products.brand}</h1>
//                 <h1>{products.price}</h1>
//                 <h1>{products.category}</h1>
//             </div>
            
//     </div>
// }

// )
//  export default List