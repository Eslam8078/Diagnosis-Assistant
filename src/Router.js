import {createBrowserRouter} from "react-router-dom";
import App from "./App";
import NotFound from "./shared/NotFound";
import Login from "./pages/Auth/Login/Login";
import Register from "./pages/Auth/Register/Register";
import Home from "./pages/Home/Home";
import Diagnosis from "./pages/Diagnosis/Diagnosis";
import Results from "./pages/Results/Results";
import Contact from "./pages/Contact us/Contact us";

  
  export const router = createBrowserRouter([
    
    {
       path: "",
      element: <App/>,
      //nesting routers
      children: [
        {
          path: "/",
          element: <Home/> ,
        },
        {
          path: "/Login",
          element: <Login/> ,
        },
        {
          path: "/Register",
          element: <Register/> ,
        },
        {
          path: "/Diagnosis",
          element: <Diagnosis/> ,
        },
       
        {
          path: "/Results",
          element: <Results/>
        },
        {
          path: "/Contact",
          element: <Contact/> ,
        },
        
       
        {
          path: '*',
          element: <NotFound/>,
        },
      ],
    },
   
  ]);