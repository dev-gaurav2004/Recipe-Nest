import { NavLink } from "react-router-dom"
import Home from "../pages/Home"
import Favourites from "../pages/Favourites"
import Recipes from "../pages/Recipes"
import Createrecipe from "../pages/Createrecipe"

const Nav = () => {
  return (
    <div className="w-full flex px-3 py-4 bg-stone-300 shadow-xl rounded-sm border-b border-stone-400">

      <h1 className="w-[10%] text-2xl font-bold text-orange-800">Recipe Nest</h1>
         
     <div className="link w-[90%] flex justify-center items-center gap-10 text-sm font-bold text-stone-800">
       <NavLink 
      to='/Home'
      className={(e)=> e.isActive ? 'text-emerald-500':' '}
      > Home </NavLink>

      <NavLink 
      to='/Favourites'
      className={(e)=> e.isActive ? 'text-emerald-500':' '}
      > Favourites </NavLink>

      <NavLink 
      to='/Recipes'
      className={(e)=> e.isActive ? 'text-emerald-500':' '}
      > Recipes </NavLink>

      <NavLink 
      to='/Createrecipe'
      className={(e)=> e.isActive ? 'text-emerald-500':' '}
      > Create Recipes </NavLink>

     </div>
      
    </div>
  )
}

export default Nav
