import React from 'react'
import { Route , Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Favourites from '../pages/Favourites'
import Recipes from '../pages/Recipes'
import Createrecipe from '../pages/Createrecipe'
import SingleRecipe from '../compenents/SingleRecipe'
import Updateinfo from '../compenents/Updateinfo'

const MainRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/Home' element={<Home />} />
        <Route path='/SingleRecipe/:id' element={<SingleRecipe />} />
        <Route path='/Favourites' element={<Favourites />} />
        <Route path='/Recipes' element={<Recipes />} />
        <Route path='/Recipe/SingleRecipe/:id' element={<SingleRecipe />} />
        <Route path='/SingleRacipe/Updateinfo/:id' element={<Updateinfo />} />
        <Route path='/Createrecipe' element={<Createrecipe />} />
    </Routes>
  )
}

export default MainRoutes
