import { useContext, useState } from "react";
import RecipeCard from '../compenents/RecipeCard';
import { Link } from "react-router-dom";
import { recipeData } from '../context/RecipeContext'


const Favourites = () => {
  let [fvrt , setfvrt] = useState(JSON.parse(localStorage.getItem('fav')) || [])

  const renderdata = fvrt.map((recipe)=>{
    return(
      <div key={recipe.id}>
         <RecipeCard id = {recipe.id} recipe={recipe}/>
      </div>
    )
  })

  return (
    <div className = 'min-h-screen  w-screen mt-3'>
      <h1 className='flex flex-wrap gap-4 px-8 py-2'>{renderdata}</h1>
    </div>
  )
}

export default Favourites
