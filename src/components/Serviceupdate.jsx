import React from 'react'
import { useNavigate } from 'react-router-dom'

const Serviceupdate = () => {
    const navigate = useNavigate()
    return (
        <div className='m-4'>
            <h1>Service Update</h1>
            <p>This is a service update page</p>
            <button onClick={() => navigate("/service")} className='bg-green-500 text-amber-50 px-1 rounded'>Back</button>
        </div>
    )
}

export default Serviceupdate
