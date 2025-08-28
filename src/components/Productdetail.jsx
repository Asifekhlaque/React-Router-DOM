import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Productdetail = () => {
    const navigate = useNavigate()
    const params = useParams()
    console.log(params)
    return (
        <div className='m-4'>
            <h1>{params.name}</h1>
            
            <button onClick={()=>navigate(-1)} className='bg-pink-500 text-amber-50 px-1 rounded'>Back</button>
        </div>
    )
}

export default Productdetail
