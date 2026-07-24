import React, { useContext } from 'react'
import { useParams } from 'react-router-dom';
import { recipeData } from '../context/RecipeContext';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';


const Updateinfo = () => {
  const navigation = useNavigate();
  const { id } = useParams();
  const { data, setData } = useContext(recipeData);

  const recipe = data.find((item) => String(item.id) === String(id));
  
  const {register , handleSubmit, reset}=useForm({
    defaultValues:{
      title: recipe.title,
      chef: recipe.chef,
      disc: recipe.disc,
       inst: Array.isArray(recipe.inst)
    ? recipe.inst.join(", ")
    : recipe.inst,
       ingr: Array.isArray(recipe.ingr)
    ? recipe.ingr.join(", ")
    : recipe.ingr,
      category: recipe.category,
      image: recipe.image,
      prepTime: recipe.prepTime,
      cookTime: recipe.cookTime
    }
  })

  let submitHandler = (recipe)=>{
    const index = data.findIndex((item) => String(item.id) === String(id));
  
    recipe.ingr = recipe.ingr
    .split(",")
    .map((item) => item.trim());

    recipe.inst = recipe.inst
    .split(",")
    .map((item) => item.trim())

    const copydata = [...data];
    copydata[index] = {...copydata[index], ...recipe};
    setData(copydata);

    localStorage.setItem("recipe", JSON.stringify(copydata))
    toast.success('Recipe updated successfully!',)
    navigation(-1);
  }


  

  return (
    <div>
      <form onSubmit={handleSubmit(submitHandler)}
      className='flex flex-col w-1/2 mx-auto mt-10'>
        
        <input 
        className='block border-b outline-0 mb-5'
        {...register('title')}
        type="text" placeholder='Recipe title' />

        <input
        className='block border-b outline-0 mb-5'
        {...register('chef')} 
        type="text" placeholder='Chef name' />

        <textarea {...register('disc')}
            placeholder='Enter description'
            className='block border-b outline-0 mb-5'>
        </textarea>
        
        <textarea {...register('inst')}
            placeholder='Enter instructions'
            className='block border-b outline-0 mb-5'>
        </textarea>

        <textarea {...register('ingr')}
          placeholder='Enter ingredients'
          className='block border-b outline-0 mb-5'>
        </textarea>

        <select{...register("category")}
          className='block border-b outline-0 mb-5'>
            <option className='text-black' value="cat-1">Dinner</option>
            <option className='text-black' value="cat-2">Lunch</option>
            <option className='text-black' value="cat-3">Breakfast</option>
        </select>

        <input
         type="number" {...register('prepTime')}
        placeholder='Prep Time (minutes)'
        className='block border-b outline-0 mb-5' />

        <input
         type="number" {...register('cookTime')}
        placeholder='Cook Time (minutes)'
        className='block border-b outline-0 mb-5' />

        <input
        {...register('image')}
         className='block border-b outline-0 mb-5'
         type="url" placeholder='enter url of image' />

        <button type='submit'
          className=' mb-5 px-4 py-2 bg-emerald-400 text-black rounded hover:bg-emerald-500 transition duration-300'
        >Update Recipe</button>
      </form>
    </div>
  )
}

export default Updateinfo
