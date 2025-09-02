import React from 'react'
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'
import  Offcanvas  from 'react-bootstrap/Offcanvas';
import Navbar from './Navbar';

export default function Searchpage() {


    const navigate=useNavigate()
    const location=useLocation();
    const [showLogin,setShowLogin]=useState(false);
   const [showPopup,setShowPopup]=useState(false);
   const [qurey,setQuery]=useState("");
   const [results, setResults]=useState([]);
  
   
       const offers=()=>{
        navigate('/Offers')
       }
     const foods=[
          { name:'Pizza',
            id:1,
            img: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/6ef07bda-b707-48ea-9b14-2594071593d1_Pizzas.png'},
      
           {
            name:'Biryani',
            id:2,
            img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/6ef07bda-b707-48ea-9b14-2594071593d1_Biryani.png'
           },
           {
            id:3,
            name:'Chinese',
            img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2025/1/24/897bc750-6b57-4e7d-9365-87c1ab2c6d7e_Chinese2.png'
           },
           {
            id:4,
            name:'PureVeg',
            img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/8f508de7-e0ac-4ba8-b54d-def9db98959e_Pure%20Veg.png'
           },
           {
            id:5,
            name:'SounthIndian',
            img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/8f508de7-e0ac-4ba8-b54d-def9db98959e_Salad-1.png'
           },
           {
            id:6,
            name:'Desserts',
            img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/6ef07bda-b707-48ea-9b14-2594071593d1_Desserts.png'
           }
      
          ];

          const handleSearch=(e)=>{
            const value=e.target.value;
            setQuery(value);

            if(value.trim()===""){
              setResults([]);
            } else{
              const filtered=foods.filter((item)=>item.name.toLowerCase().includes(value.toLowerCase())
            );
            setResults(filtered);
            }
          };

      
    
         

      return (
    <>
        <Navbar></Navbar>
         <div style={{padding:'40px', textAlign:'center'}}>
         
          <input type='text' placeholder='Search for food...' value={qurey} onChange={handleSearch} style={{padding:'20px', width:'60%', border:'1px solid black', borderRadius:'8px', marginBottom:'20px'}}/>
           <div >
              {results.map((item,i)=>(
                <div key={i} style={{margin:'10px'}}>
                  <img src={item.img}  style={{width:'150px'}}/>
                </div>
           ))}
           </div>
         </div>
    


     {/* < div style={{padding:'20px'}}>
      <input type='search' placeholder='Search for Restaurants and Food                                                                                                                                            🔍' style={{width:'80%', marginTop:'90px', height:'40px', marginLeft:'100px', }}value={qurey} onChange={(e)=>setQuery(e.target.value)} />
    
     <div style={{display:'flex', flexWrap:'wrap', gap:'20px'}}>
       {filteredCategories.length>0 ?(filteredCategories.map((cat)=>(
        <div key={cat.id} style={{cursor:'pointer', textAlign:'center', marginLeft:'50px'}} onClick={()=>navigate(`/category/${cat.name}`)}>
          <img src={cat.img} width={150}/>
          <p>{cat.name}</p>
        </div>
       ))
      ):( 
        <p>No categories found</p>
     ) }
     </div>
    
     </div>  */}






    </>
  )
}
