import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function ProductDetails() {
    const {id}=useParams();
    const navigate=useNavigate()
    const products=[
        {id:1,name:"iPhone 15",price:"79,999",description:"Latest iPhone with A17 Bionic Chip."},
        {id:2,name:"Samsung S24",price:"74,999",description:"Flagship Samsung Smartphone"},
        {id:3,name:"OnpePlus 12",price:"59,999",description:"High-Performance onePlus device"}
    ]
    const product=products.find((p)=>p.id==parseInt(id))
    if(!product){
        return <h2>Product not Found</h2>
    }
  return (
    <div>
      <h1>{product.name}</h1>
      <p><strong>Price:</strong>{product.price}</p>
      <p><strong>Description:</strong>{product.description}</p>
      <button onClick={()=>navigate(-1)}>Go back</button>
    </div>
  )
}

export default ProductDetails

