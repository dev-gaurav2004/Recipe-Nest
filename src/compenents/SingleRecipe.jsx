import React from 'react'
import { useParams } from 'react-router-dom'
import {useContext , useState} from 'react'
import { recipeData } from '../context/RecipeContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { IoMdArrowBack } from "react-icons/io";
import { TbBowlSpoonFilled } from "react-icons/tb";
import { BsCaretRightFill } from "react-icons/bs";
import { CiShoppingBasket } from "react-icons/ci";
import { LuNotepadText } from "react-icons/lu";
import { RiHeartFill, RiHeartLine } from 'react-icons/ri'

const SingleRecipe = () => {

  const param = useParams();
  const {data , setData} = useContext(recipeData);

  const navigation = useNavigate();
  
 const recipe = data.find((recipe) => recipe.id == param.id);

 const backtoPage = ()=>{
  navigation(-1);
 }

 const changepage = ()=>{
  navigation(`/SingleRacipe/Updateinfo/${recipe.id}`)
 }

 let [fvrt , setfvrt] = useState(JSON.parse(localStorage.getItem('fav')) || [])

 const deleteHandler = ()=>{
  //recipe delete code from localstorage recipe
    const filterdata = data.filter((r) => String(r.id) !== String(param.id));
    setData(filterdata);

  //recipe delete code from localstorage fav
    const favData = JSON.parse(localStorage.getItem("fav")) || [];
    const updatedFav = favData.filter(
      (f) => String(f.id) !== String(param.id)
    );

    localStorage.setItem("fav", JSON.stringify(updatedFav));

    toast.success('Delete successfuly')
    localStorage.setItem("recipe", JSON.stringify(filterdata))
    navigation(-1);
 };

 

 const favorate = ()=>{
  let cpdata = [...fvrt];
  cpdata.push(recipe);
  setfvrt(cpdata);
  localStorage.setItem('fav', JSON.stringify(cpdata));
 }

 const unfavorate = ()=>{
  let filterdata =  fvrt.filter((f) => f.id !== recipe.id);
  setfvrt(filterdata);
  localStorage.setItem('fav', JSON.stringify(filterdata));
 }

  return recipe ?<div className='w-full h-full px-8'>
    <button onClick={backtoPage}
     className='text-lg px-3 py-1 mt-2 mb-1 rounded-md flex justify-start items-center gap-3'>
      <IoMdArrowBack /> <span>Back to Recipes</span></button>
     
    <img className='mb-3 h-80 w-full object-cover rounded-3xl' 
    src={recipe.image} alt='damage' />

    <div className="card flex gap-5 mb-5">

      <div className='card-1 relative rounded-3xl border border-slate-300 shadow-lg hover:shadow-xl w-1/4 h-fit bg-teal-100 px-5 py-2'>
      {fvrt.find((f)=> f.id === recipe.id)?
      <i onClick={unfavorate} className='text-3xl text-red-500 absolute right-[10%] top-[10%]'><RiHeartFill /></i>
       :  <i onClick={favorate} className='text-3xl text-red-500 absolute right-[10%] top-[10%]'><RiHeartLine /></i>}
       

        
        <h1 className='text-xl font-bold mb-4 text-slate-700'>{recipe.title}</h1>
        <h2 className='w-fit h-fit rounded-md px-3 py-1 bg-slate-300/50 text-slate-700 text-sm font-bold mb-3 '> Chef : {recipe.chef}</h2>
        <h3 className='w-fit h-fit bg-slate-300/50 text-slate-700 rounded-md px-3 py-1 font-bold '>{recipe.category}</h3>

        <div className="subcard flex justify-between mt-4">

          <div className=" sc-1 timing px-2 py-3 w-fit h-fit bg-slate-300/50 rounded-md text-slate-700 items-center flex flex-col shadow-lg border border-slate-200 ">
            <h3 className='font-base '>Prep time</h3>
            <h2 className='font-bold text-black text-sm'>{recipe.prepTime} min</h2>
          </div>

          <div className="sc-2 timing px-2 py-3 w-fit h-fit bg-slate-300/50 rounded-md text-slate-700 items-center flex flex-col shadow-lg border border-slate-200 ">
            <h3 className='font-base '>Cook Time</h3>
            <h2 className='font-bold text-black text-sm'>{recipe.cookTime} min</h2>
          </div>

        </div>
      </div>

      <div className='card-2 w-1/4 h-fit bg-teal-100 px-5 py-2 rounded-3xl    border border-slate-300 shadow-lg hover:shadow-xl '>
        
        <p className='text-md/5 font-base text-slate-600 text-center'>
         <span className='font-bold text-red-500 text-lg'>About</span> <br /> {recipe.disc}</p>

        <div className='btn mt-3 flex justify-center gap-6'>
          <button onClick={changepage}
          className='px-4 py-2 bg-green-300 rounded-md hover:bg-green-400 transition-all duration-300'>
          Update</button>

          <button onClick={deleteHandler}
          className='px-4 py-2 bg-red-400 rounded-md hover:bg-red-500 transition-all duration-300'>
          Delete</button>
        
        </div>
      </div>

      <div className="card-3 font-bold w-1/4 h-fit bg-teal-100 px-5 py-2 rounded-3xl border border-slate-300 shadow-lg hover:shadow-xl ">
        <ul>
          <span className='flex items-center gap-2  text-lg text-red-500'><CiShoppingBasket className='text-[1.5vw]' />Ingredians</span>
          {recipe.ingr.map((item , index)=>(

            <li key={index} className='flex items-center gap-3 mb-2'><TbBowlSpoonFilled /> {item}</li>
          ))}
        </ul>
      </div>

      <div className="card-4 right-inst font-bold w-1/4 h-fit bg-teal-100 px-5 py-2 rounded-3xl border border-slate-300 shadow-lg hover:shadow-xl ">
          <ul>
            <span className='flex items-center gap-2  text-lg text-red-500 mb-2' ><LuNotepadText /> Instructions</span>
            {recipe.inst.map((item,index)=>(
              <li key={index} className='flex items-center gap-3 mb-3 bg-teal-200 px-3 py-1 rounded-md border border-slate-300'><BsCaretRightFill /> {item}</li>
            ))}
          </ul>
      </div>
    </div>
    


  </div> : "Loading...";
}

export default SingleRecipe
