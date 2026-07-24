import RecipeCard from '../compenents/RecipeCard';
import { recipeData } from '../context/RecipeContext'
import { useContext } from "react"

const Recipes = () => {
  let {data} = useContext(recipeData);

  const renderdata = data.map((recipe)=>{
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

export default Recipes
