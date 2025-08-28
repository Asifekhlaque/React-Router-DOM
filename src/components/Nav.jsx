import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Nav = () => {
    return (
        <div className='flex gap-4 justify-center p-4'>
            <NavLink className={(e) => e.isActive ? "text-pink-300" : ""} to="/">Home</NavLink>
            <NavLink className={(e) => e.isActive ? "text-green-300" : ""} to="/about">About</NavLink>
            <NavLink className={(e) => e.isActive ? "text-blue-300" : ""} to="/contact">Contact</NavLink>
            <NavLink className={(e) => e.isActive ? "text-orange-300" : ""} to="/product">Product</NavLink>
            <NavLink className={(e) => e.isActive ? "text-yellow-300" : ""} to="/service">Service</NavLink>
        </div>
    )
}

export default Nav