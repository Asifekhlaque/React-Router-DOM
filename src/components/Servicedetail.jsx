import React from 'react'
import { useNavigate } from 'react-router-dom'

const Servicedetail = () => {
    const navigate = useNavigate()
    return (
        <div className='m-4'>
            <h1>Service</h1>
            <p>This is a service</p>
            <button onClick={() => navigate(-1)} className='bg-pink-500 text-amber-50 px-1 rounded'>Back</button>
        </div>
    )
}

export default Servicedetail