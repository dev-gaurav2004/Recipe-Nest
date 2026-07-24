import React from 'react'
import Nav from './compenents/Nav'
import MainRoutes from '../src/routes/MainRoutes'

const App = () => {
  return (
    <div className='w-screen min-h-screen bg-stone-200'>
      <Nav />
      <MainRoutes />
    </div>
  )
}

export default App
