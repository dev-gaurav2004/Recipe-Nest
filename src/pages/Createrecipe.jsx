import React from 'react'
import { useForm } from 'react-hook-form'
import {useContext} from 'react'
import { recipeData } from '../context/RecipeContext'
import { nanoid } from 'nanoid'
import { toast } from 'react-toastify'

const Createrecipe = () => {
  const {register , handleSubmit, reset , formState: {errors}}=useForm()
  const {data, setData} = useContext(recipeData)

  let submitHandler = (recipe)=>{
    recipe.id = nanoid();

    recipe.ingr = recipe.ingr
    .split(",")
    .map((item) => item.trim());

    recipe.inst = recipe.inst
    .split(",")
    .map((item) => item.trim())

    
     let copydata = [...data];
     copydata.push(recipe);
      setData(copydata)
      toast.success("created successfully")
      reset();

      localStorage.setItem("recipe", JSON.stringify(copydata))
   }
   


  return (
    <div className='w-full h-full px-4 py-4 text-black'>
      <form onSubmit={handleSubmit(submitHandler)}
      className='flex flex-col w-1/2 mx-auto mt-10'>
        
        <input 
        className='block border-b outline-0'
        {...register('title', {required:'Recipe name is required'})} 
        type="text" placeholder='Recipe title' />
        <p className='text-red-500 mb-5'>{errors.title?.message}</p>

        <input
        className='block border-b outline-0'
        {...register('chef', {required:'Chef name is required'})} 
        type="text" placeholder='Chef name' />
        <p className='text-red-500 mb-5'>{errors.chef?.message}</p>
        

        <textarea {...register('disc', {required:'Description is required'})}
            placeholder='Enter description'
            className='block border-b outline-0'>
        </textarea>
        <p className='text-red-500 mb-5'>{errors.disc?.message}</p>
        
        <textarea {...register('inst', {required:'Instructions are required'})}
            placeholder='Enter instructions'
            className='block border-b outline-0'>
        </textarea>
        <p className='text-red-500 mb-5'>{errors.inst?.message}</p>

        <textarea {...register('ingr', {required:'Ingredients are required'})}
        placeholder='Enter ingredients'
         className='block border-b outline-0'>
        </textarea>
        <p className='text-red-500 mb-5'>{errors.ingr?.message}</p>

        <select{...register("category")}
          className='block border-b outline-0 mb-5'>
            <option className='text-black' value="Dinner">Dinner</option>
            <option className='text-black' value="Lunch">Lunch</option>
            <option className='text-black' value="Breakfast">Breakfast</option>
        </select>

        <input
         type="number" {...register('prepTime', {required:'Prep time is required'})}
        placeholder='Prep Time (minutes)'
        className='block border-b outline-0' />
        <p className='text-red-500 mb-5'>{errors.prepTime?.message}</p>

        <input
         type="number" {...register('cookTime', {required:'Cook time is required'})}
        placeholder='Cook Time (minutes)'
        className='block border-b outline-0' />
        <p className='text-red-500 mb-5'>{errors.cookTime?.message}</p>

        <input
        {...register('image', {required:'Image URL is required'})}
         className='block border-b outline-0'
         type="url" placeholder='enter url of image' />
        <p className='text-red-500 mb-5'>{errors.image?.message}</p>

        <button type='submit'
          className='mb-5 px-4 py-2 bg-emerald-400 text-black rounded hover:bg-emerald-500 transition duration-300'
        >Save Recipe</button>
      </form>
    </div>
  )
}

export default Createrecipe
