import React from 'react'
import { useNavigate } from 'react-router-dom'
import Recipes from './Recipes'
import Createrecipe from './Createrecipe'
import banner from '../assets/banner.jpeg'
import { useContext } from 'react'
import { recipeData } from '../context/RecipeContext'
import SingleRecipe from '../compenents/SingleRecipe'
import { Link } from 'react-router-dom'

const Home = () => {
  const {data} = useContext(recipeData);
  const TopRecipe = data.slice(0,3);
  
  const navigation = useNavigate()
  const ExploreRecipe = ()=>{
      navigation('/Recipes')
  }

  const Createrecipe = ()=>{
    navigation('/Createrecipe')
  }
 

  return (
    <div className='flex flex-col items-center'>
        <div className="img w-full h-[55vh] px-10 py-5 bg-[url('assets/banner.jpeg')] bg-cover bg-center flex flex-col justify-center items-end">

          <h3 className="text-6xl font-bold text-slate-400 mb-10">Welcome to Recipe Nest</h3>
          <p className="text-lg text-slate-200 mb-10">Discover easy, healthy and tasty recipes that you can cook in minutes.</p>

          <div className="btn flex gap-8">
           <button onClick={ExploreRecipe}
            className="px-3 py-2 bg-green-400 rounded font-thin cursor-pointer">Explore Recipes</button>
           <button onClick={Createrecipe}
            className="px-3 py-2 bg-green-600 rounded font-thin cursor-pointer">Create Recipe</button>
          </div>

        </div>

        <div className="part-2 w-full h-[40vh] bg-[url('assets/p2.jpeg')] bg-cover flex flex-col items-center gap-3">
          <h1 className="text-2xl font-bold text-red-600">Top Recipes</h1>
          <div className="recipe w-fit h-[26vh] flex gap-3">
           {TopRecipe.map((recipe)=>(

              <Link to={`/SingleRecipe/${recipe.id}`} key={recipe.id}
               className=' h-full px-1 py-1 flex flex-col items-center hover:scale-101 ease-out bg-slate-400 shadow-md shadow-black-500/80 hover:shadow-xl transition-all
              duration-300 rounded-md'>

              <img className='w-full h-[85%]' src={recipe.image} alt="" />
              <p className='text-md font-bold text-white'>{recipe.title}</p>
            </Link>
           ))}
        </div>
        </div>

        

         
        
    </div>
  )
}

export default Home