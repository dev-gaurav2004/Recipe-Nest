import React from 'react'
import { Link } from 'react-router-dom'
import SingleRecipe from './SingleRecipe'

const RecipeCard = (props) => {

    let {title ,id , image ,chef ,disc} = props.recipe


  return (
    <div className=' hover:scale-101 ease-out h-fit w-[18vw] px-2 py-2 bg-stone-300 shadow-md shadow-black-500/80 hover:shadow-xl transition-all
duration-300 rounded-md'>
  
      <Link to={`/Recipe/SingleRecipe/${id}`}>
      
        <img className=' border border-black h-40 w-[18vw] mb-3 object-cover rounded overflow-hidden'
         src={image} alt="damage"
        />

        <h1 className='text-md font-bold mb-2  text-stone-900'>{title}</h1>
        <h4 className='text-md font-bold mb-2 text-stone-700'>{chef}</h4>
        <p className='text-sm/4.5 font-thin text-stone-900 '>{disc.slice(0,50)}...{" "} <small className='text-emerald-600'> more </small></p>

      </Link>
    </div>

  )
}

export default RecipeCard
