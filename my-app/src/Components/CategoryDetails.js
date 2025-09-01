import React from "react";
import { useState } from "react";
import { useParams, } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import  Offcanvas  from 'react-bootstrap/Offcanvas';

export function CategoryDetails(){
    const{categoryName}=useParams();
    const navigate=useNavigate()
              const [showLogin,setShowLogin]=useState(false);
              const [showPopup,setShowPopup]=useState(false);
            
              const [isHover,setIsHover]=useState(false);

              const search=()=>{
        navigate('/Searchpage')

       }
       const offers=()=>{
        navigate('/Offers')
       }

        

    const data={
        Pizza:{
            title :"Pizza",
            description:"Cheesilicious pizzas to make every day extraordinary.",
            restaurants :[
                {   
                    img:'https://content.jdmagicbox.com/comp/def_content_category/pizza-outlets-dominos-10370639-s7ygy9s6l6-250.jpg',
                    name:'The Buger House',
                    time:'3.7 55-60min',
                    cuisines:'Beverages, fast Food,Burger',
                    location:'Chhindwara city',

                },
                {   
                    img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_366/RX_THUMBNAIL/IMAGES/VENDOR/2025/6/14/ddcc7b97-2abd-4cfa-a2a2-5eb3975437f3_72853.JPG',
                    name:'Urban cafe',
                    time:'3.8 55-60min',
                    cuisines:'Snacks, Pizzas',
                    location:'Chhindwara city',

                },
                {   
                    img:'https://content.jdmagicbox.com/comp/def_content_category/pizza-outlets-dominos-10370639-s7ygy9s6l6-250.jpg',
                    name:'Sunfire Rooftop',
                    time:'3.7 45-50min',
                    cuisines:'Pizzas',
                    location:'Chhindwara city',

                },
                {   
                    img:'https://content.jdmagicbox.com/v2/comp/delhi/t2/011pxx11.xx11.140324175409.k3t2/catalogue/dominos-pizza-imt-manesar-delhi-pizza-outlets-48xo4u5-250.jpg',
                    name:'Tasty Talk',
                    time:'4.1 55-60min',
                    cuisines:'Chinese, pizzas',
                    location:'Chhindwara city',

                }
            ]
        },
        Biryani:{
            title:'Biryani',
            description:'Expolre Hot & Spicy dishese that are a speciality of Sounth indian.',
            restaurants:[
                {   
                     img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_366/RX_THUMBNAIL/IMAGES/VENDOR/2025/1/21/66bebcda-1c9c-46ac-ab0b-a4d7828eca8c_1030891.JPG',
                    name:'Sunfire Rooftop',
                    time:'3.7 45-50min',
                    cuisines:'Mutton Biryani',
                    location:'Chhindwara city',

                },
                {   
                    img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_366/v6fxs2qhba0uq1cinj5n',
                    name:'Hotel Sai Nath',
                    time:'4.1, 50-55min',
                    cuisines:'Sounth Indian,Chinese',
                    location:'Railway sation',

                },
                {   
                    img:'https://www.thehosteller.com/_next/image/?url=https%3A%2F%2Fstatic.thehosteller.com%2Fhostel%2Fimages%2Fimage.jpg%2Fimage-1744199226259.jpg&w=2048&q=75',
                    name:'Indian cafe house',
                    time:'4.4, 35-40min',
                    cuisines:'Fast Food',
                    location:'Raliway station',

                }
            ]
        },
       
                 Chinese:{
            title:'Chinese',
            description:'transporant your taste buds to thr heart of Chinese cuisine with these scrumptious dishes.',
            restaurants:[
                {   
                     img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_366/RX_THUMBNAIL/IMAGES/VENDOR/2025/6/9/78bdc1c8-852e-4f4f-8894-e61832df0a64_1024342.JPG',
                    name:'Satakar Resturant',
                    time:'3.7 45-50min',
                    cuisines:'Sounth Indian',
                    location:'Chhindwara city',

                },
                {   
                    img:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/27/d9/be/8f/family-chicken-platter.jpg',
                    name:'The Fusion Lounge',
                    time:'4.1, 50-55min',
                    cuisines:'Sounth Indian,Chinese',
                    location:'Railway sation',

                },
                {   
                    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvf1ag0DcFzoh2E-g6SZD-oBZ1a4wlYGXsZA&s',
                    name:'Tasty Talk',
                    time:'4.4, 35-40min',
                    cuisines:'Chinese,Tandoor',
                    location:'Raliway station',

                }
            ]
        },
              PureVeg:{
            title:'PureVeg',
            description:'A Vegetarian paradise loaded with options to satisfy your cravings.',
            restaurants:[
                {   
                     img:'https://content.jdmagicbox.com/comp/tirupur/r7/9999px421.x421.220329211747.z5r7/catalogue/hotel-apoorva-palladam-pure-veg-restaurants-z4z43nmdbu.jpg',
                    name:'Sartkar Restaturant',
                    time:'3.7 45-50min',
                    cuisines:'Sounth indian, Indian',
                    location:'Satkar city',

                },
                {   
                    img:'https://content.jdmagicbox.com/comp/avanashi/s6/9999p4296.4296.170628163421.m4s6/catalogue/cafe-udupi-ruchi-avanashi-ho-avanashi-restaurants-1jpefd1-250.jpg',
                    name:'Hotel Sai Nath',
                    time:'4.1, 50-55min',
                    cuisines:'Sounth Indian,Chinese',
                    location:'Railway sation',

                },
                {   
                    img:'https://content.jdmagicbox.com/comp/def_content/pure_veg_restaurants/default-pure-veg-restaurants-1.jpg',
                    name:'Urban cafe',
                    time:'4.4, 35-40min',
                    cuisines:'snacks,pizzas',
                    location:'Raliway station',

                }
            ]
        },
         SounthIndian:{
            title:'Sounth Indian',
            description:'Expolre Hot & Spicy dishese that are a speciality of Sounth indian.',
            restaurants:[
                {   
                     img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWhbjqQVLUFWAve4S-kaWOR8TFNoXPjcp5ng&s',
                    name:'Sunfire Rooftop',
                    time:'3.7 45-50min',
                    cuisines:'Pizzas',
                    location:'Chhindwara city',

                },
                {   
                    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTinCKGPNr2g5zx4Qet43b2n3rGXhO-_ppJww&s',
                    name:'Hotel Sai Nath',
                    time:'4.1, 50-55min',
                    cuisines:'Sounth Indian,Chinese',
                    location:'Railway sation',

                },
                {   
                    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY3nrVm6NafjWW7jBuNiO0qYwW9Fka77y8k28Gcnis5NCI_fiULV1Nl22NQhyK9B7zzPQ&usqp=CAU',
                    name:'Indian cafe house',
                    time:'4.4, 35-40min',
                    cuisines:'Fast Food',
                    location:'Raliway station',

                }
            ]
        },
         Desserts:{
            title:'Desserts',
            description:'Feast an amzing desserts tponsatify your sweet tooth',
            restaurants:[
                {   
                     img:'https://t3.ftcdn.net/jpg/03/01/97/86/360_F_301978652_O0aPwap1JaEVaAhj3mIlbqNnJGmRyCzC.jpg',
                    name:'Bharat Mewad Ice creams',
                    time:'3.7 45-50min',
                    cuisines:'Icecrems, Desserts',
                    location:'Chhindwara city',

                },
                {   
                    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXzuKZL1VpQ2E-E6ZiDAQZARYrauVMSzA8-w&s',
                    name:'Shriji Namkeen',
                    time:'4.1, 50-55min',
                    cuisines:'snacks',
                    location:'Railway sation',

                },
                {   
                    img:'https://images.unsplash.com/photo-1551024601-bec78aea704b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGVzc2VydHxlbnwwfHwwfHx8MA%3D%3D',
                    name:'The Belgian Waffels',
                    time:'4.4, 35-40min',
                    cuisines:'Desserts',
                    location:'Raliway station',

                }
            ]
        }

        
    };
    const categoryData=data[categoryName] || {restaurants:[]};
     


   return(
    <>
    <nav className='navbar navbar-expand-lg navbar-light bg-light px-5 shadow-sm ' style={{display:'flex', alignItems:'center', gap:'24px', padding:'10px 20px', position:"sticky", top:'0', zIndex:'1000'}}>
       <div className='conatiner-fluid d-flex align-items-center'>
        <a href='#' className='navbar-logo d-flex align-items-center '>
        <div style={{position:'relative',display:'inline-block', cursor:'pointer', margin:'10px'}} onMouseEnter={()=>setIsHover(true)}onMouseLeave={()=>setIsHover(false)}>
        <img src='https://www.shutterstock.com/image-vector/food-logo-label-company-grocery-600w-2336644011.jpg' alt='logo' style={{height:'70px', width:'100px'}}/>
        {isHover && (
        <div style={{position:'absolute', bottom:'-25px', left:'50%', transform:'translateX(-50%)', backgroundColor:'white', color:'orangered', padding:'2px 5px', borderRadius:'5px', boxShadow:'0 0 5px', fontSize:'14px', whiteSpace:'nowrap',}}>
           Shutterstock
        </div>
            
        )}
        </div>
       <span className='ms-2 fw-bold px-5' style={{color:'orange',cursor:'pointer', color:'black'}} onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')}>Foodie</span>
       </a>
        <span className=' nav-link fw-semibold ' style={{cursor:'pointer' , marginLeft:'300px'}} onClick={search} onMouseEnter={(e)=>(e.target.style.color="orange")} onMouseLeave={(e)=>(e.target.style.color="black")}>🔍Search</span>

        <ul className='navbar-nav d-flex align-items-center gap-4 mb-0'>
          <li className='nav-items'>
            <span className='nav-link fw-semibold' style={{cursor:'pointer', marginLeft:'140px', color:'black'}} onClick={offers} onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')}>％Offers</span>
          </li>
        </ul>

        <div className='sign'>
          <span className='' style={{color:'orange',cursor:'pointer',  marginLeft:'120px',color:'black'}} onClick={()=> setShowLogin(true)}  onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')} >👨🏻‍💼Sign in</span>
        </div>
        <Offcanvas show={showLogin} onHide={()=>setShowLogin(false)} placement="end">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>Login</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <p>or create an account</p>
                    <input type='tel' placeholder='phone number' className='form-control mb-3'/>
                    <div style={{background:'orange', color:'white', textAlign:'center', padding:'10px', borderRadius:'5px', cursor:'pointer'}}>Login</div>
                    <small className='text-muted d-block mt-2'>
                        By clicking on Login, I accept the Terms& Conditions & Privacy
                    </small>
                
                </Offcanvas.Body>

            </Offcanvas>
            <div  style={{position:"relative", display:'inline-block', cursor:'pointer'}}>
              <div onMouseEnter={()=>setShowPopup(true)} onMouseLeave={()=>setShowPopup(false)} style={{display:'flex', alignItems:'center', color:'block', }}>
                <span style={{marginLeft:'100px',padding:'2px 4px', borderRadius:'4px'}}>0</span>
                <span style={{ color:'black'}}>Card</span>
              </div>
              {showPopup && (
                <div style={{position:'absolute', top:"110%", right:'0',background:"white", border:"1px solid #ddd", borderRadius:'8px', padding:"20px", width:"200px", boxShadow:"0 4px 12px rgba(0,0,0,0.1)", zIndex:'100'}}>
                  <h4 style={{margin:0, fontWeight:'bold', color:'#333', }}>Card Empty</h4>
                  <p style={{margin:0, fontSize:'14px', color:'#666'}}>Good food is always cooking! Go ahed, order some yummy items from the menu.</p>
                </div>
              )}

            </div>

       </div>       
       
    </nav>

    <div style={{padding:"20px", fontFamily:'Arial' ,  }}>
        <h2 style={{marginTop:'30px', marginLeft:'50px', fontSize:'40px', fontWeight:'bold'}}>{categoryData.title}</h2>
        <p style={{marginTop:'10px', marginLeft:'50px', fontSize:'19px',}}>{categoryData.description}</p>
        <h3 style={{marginTop:'30px', marginLeft:"50px"}}>Restaurants to explore</h3>
        <div style={{display:'flex', flexWrap:'wrap', gap:'120px', marginLeft:'40px'}}>
        {categoryData.restaurants.map((rest,index)=>(
            
            <div key={index} style={{  border:'1px solid #eee', display:'flex',marginTop:'30px', flexDirection:'column',borderRadius:'8px',padding:'10px', width:'220px', transition:'all 0.3s ease', cursor:'pointer'}} onMouseEnter={(e)=>{ e.currentTarget.style.transform="scale(1.07)"; e.currentTarget.style.boxShadow="0 6px 20px rgba(0,0,0,0.1)"}} onMouseLeave={(e)=>{ e.currentTarget.style.transform='scale(1)';e.currentTarget.style.boxShadow="none"}}>

                <img  src={rest.img} alt={rest.name} style={{width:'100%', height:'140px',  borderRadius:"8px", marginRight:'10px', borderRadius:'8px'}}/>
        
                <div>
                <h4 style={{margin:'0'}}>{rest.name}</h4>
                <p style={{margin:'4px 0', color:"#555"}}>{rest.time}</p>
                <p style={{margin:'0', fontSize:"14px",color:'#888'}}>{rest.location}</p>
            
            </div>
            </div>
        ))}
    </div>
    </div>
    </>
   )


}