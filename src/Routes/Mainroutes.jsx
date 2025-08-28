import React from 'react'
import Home from '../components/Home'
import About from '../components/About'
import Contact from '../components/Contact'
import Product from '../components/Product'
import Service from '../components/Service'
import Servicedetail from '../components/Servicedetail'
import Serviceupdate from '../components/Serviceupdate'
import { Route, Routes } from 'react-router-dom'
import Productdetail from '../components/Productdetail'

const Mainroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/product" element={<Product />} />
      <Route path="/productdetail/:name" element={<Productdetail />} />
      <Route path="/service" element={<Service />}>
        <Route path="/service/detail" element={<Servicedetail />} />
        <Route path="/service/update" element={<Serviceupdate />} />
      </Route>
    </Routes>
  )
}

export default Mainroutes