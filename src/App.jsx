import React from 'react'
import Nav from './components/Nav'
import Mainroutes from './Routes/Mainroutes'

const App = () => {
  return (
    <div className='w-screen h-screen bg-blue-950 text-white'>
      <Nav />
      <Mainroutes />
    </div>
  )
}

export default App
