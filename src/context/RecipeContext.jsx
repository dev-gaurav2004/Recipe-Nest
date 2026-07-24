import React, { useEffect } from 'react'
import { createContext } from 'react'
import { useState } from 'react'

export const recipeData = createContext(null)



const RecipeContext = (props) => {

    let [data , setData] = useState([])

    useEffect(()=>{
      setData(JSON.parse(localStorage.getItem("recipe")) || [])
    }, [])

  return (
    <div>
      <recipeData.Provider value={{ data, setData }}>
        {props.children}
      </recipeData.Provider>
    </div>
  )
}

export default RecipeContext
