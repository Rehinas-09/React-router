import React from 'react'
import { Link } from 'react-router-dom';

function ProductList() {
    const product=[
        {id:1,name:"iPhone 15",price:"79,999"},
        {id:2,name:"Samsung S24",price:"74,999"},
        {id:3,name:"One Plus 12",price:"59,999"}
    ];
  return (
    <div>
      <h1>Products</h1>
      <ul>
        {
            product.map((product)=>(
                <li key={product}>
                    {product.name}-{product.price}{""}
                    <Link to={`/products/${product.id}`}>View Details</Link>
                </li>
            ))
        }
      </ul>
    </div>
  )
}

export default ProductList


