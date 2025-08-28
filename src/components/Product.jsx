import React from 'react'
import { useNavigate } from 'react-router-dom'

const Product = () => {
    const navigate = useNavigate()
    const navHandler = (name) => {
        navigate(`/productdetail/${name}`)
    }
    return (
        <div className='m-4'>
            <h1>Product 1</h1>
            <button onClick={()=>navHandler("Product 1")} className='bg-red-500 text-amber-50 px-1 rounded'>Buy Now</button>
            <h1>Product 2</h1>
            <button onClick={()=>navHandler("Product 2")}className='bg-blue-500 text-amber-50 px-1 rounded'>Buy Now</button>
            <h1>Product 3</h1>
            <button onClick={()=>navHandler("Product 3")}className='bg-green-500 text-amber-50 px-1 rounded'>Buy Now</button>
        </div>
    )
}

export default Product