import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

const Service = () => {
    const navigate = useNavigate()
    return (
        <div className='m-4'>
            <h1>Service</h1>
            <button onClick={() => navigate('/service/detail')} className='bg-yellow-500 text-amber-50 px-1 rounded'>More Detail</button>
            <button onClick={() => navigate('/service/update')} className='bg-blue-500 text-amber-50 px-1 rounded'>Update Detail</button>
            <hr className='mt-4' />
            <Outlet />
        </div>
    )
}

export default Service
