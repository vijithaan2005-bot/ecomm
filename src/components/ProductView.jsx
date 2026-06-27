import React from 'react'
import {useParams} from 'react-router-dom'

 
const ProductView =({sweets})=>{
    let {productId}=useParams()
    const product=sweets.find((sweet)=>sweet.id===productId)
    if (!product){
        return <h2>Product not found!</h2>
    }
    return(
        <div style={{display:'flex', marginTop:30,justifyContent:'center',textAlign:'center',alignItems:'center'}} >
            
             <div>
                
            <img src={product.img} alt="" width={300} />
            <h2>{product.name}</h2>
            <p>Price: {product.price}</p>
            <p style={{fontSize:20}}>Description:  {product.description}</p>
            </div>
         
        </div>
    )
}

export default ProductView