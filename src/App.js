import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'; 
import Home from './Components/Home'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Searchpage from './Components/Searchpage';
import Offers from './Components/Offers'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { CategoryDetails } from './Components/CategoryDetails';
import CardDetails from './Components/CardDetails';
import RestaurantDetails from './Components/RestaurantDetails';
import { CartProvider } from './context/CartContext';
import Cartpage from './Components/Cartpage';
function App() {
  return (    
    <>  
    <CartProvider> 
    <Router>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        { <Route path='Searchpage' element={<Searchpage></Searchpage>}></Route> }
        <Route path='/Offers' element={<Offers></Offers>}></Route>
        <Route path='/card/:id' element={<CardDetails></CardDetails>}></Route>

        <Route path='/category/:categoryName' element={<CategoryDetails></CategoryDetails>}></Route>
        <Route path='/restaurant/:id' element={<RestaurantDetails></RestaurantDetails>}></Route>
        <Route path='/cartpage' element={<Cartpage></Cartpage>}></Route>
      

      </Routes>
      </Router>
    
      </CartProvider> 
    </>
  );
}

export default App;
