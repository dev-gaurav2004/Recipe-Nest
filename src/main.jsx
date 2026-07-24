import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./index.css";
import {HashRouter} from "react-router-dom";
import RecipeContext from './context/RecipeContext.jsx';
import { ToastContainer } from 'react-toastify';

createRoot(document.getElementById('root')).render(
  <RecipeContext>
    <HashRouter>
      <App />
      <ToastContainer />
    </HashRouter>
  </RecipeContext>
)
