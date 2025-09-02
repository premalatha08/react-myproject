import React, {useState,useRef, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import  Offcanvas  from 'react-bootstrap/Offcanvas';
import { useCart } from '../context/CartContext';
import {CartContext} from '../context/CartContext'
import Navbar from './Navbar';

export default function Home() {
         const[showLocation, setShowLocation]=useState(false);
         const navigate=useNavigate()
          const [showLogin,setShowLogin]=useState(false);
          const [showPopup,setShowPopup]=useState(false);
          const scrollRef=useRef(null);
          const [isHover,setIsHover]=useState(false);
          const {cart}=useContext(CartContext)
        
          
          const [showFilter,setShowFilter]=useState(null);
          

          
           
              const cartCount=cart.reduce((acc,item)=>acc+item.qty,0)
  
    
       const getLocation= ()=>{
        setShowLocation(!showLocation)

       }

       const search=()=>{
        navigate('/Searchpage');

       }
       const offers=()=>{
        navigate('/Offers')
       }
        
      
       
       const categories=[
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
       
          const  restaurants=[
            {
              id:'1', name:'Pizza Hut', img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2024/12/5/f249ac91-2d8f-472b-b60c-4a7ea4ed9f86_1003415.jpg',
              distance:'3 ', rating:'4.2', veg:false, cost:1200 ,
            },
            {
              id:'2', name:'Urban Cafe', img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/2469fa88ee9b0b5d1366ba88f2a7fa7f', 
              distance:'7',rating:'4.0', veg:true, cost:1400 ,
            },
            {
              id:'3', name:'Burger House', img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2024/8/31/fa2b070a-7908-4ac7-b66f-f63633284c0d_951058.jpg', 
              distance:' 4', rating:3.8, veg:false, cost:1200 ,
            },
            {
              id:'4', name:'Belgian waffle', img:'https://images.unsplash.com/photo-1551024601-bec78aea704b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGVzc2VydHxlbnwwfHwwfHx8MA%3D%3D', 
              distance:'3.5', rating:4.5, veg:true, cost:1700 ,
            },
            {
              id:'5', name:'Sardar Restaurant', img:'https://content.jdmagicbox.com/comp/tirupur/r7/9999px421.x421.220329211747.z5r7/catalogue/hotel-apoorva-palladam-pure-veg-restaurants-z4z43nmdbu.jpg',
              distance:'3', rating:4.3, veg:true, cost:2000 ,
            },
            {
              id:'6', name:'Ramesh Cafe', img:'https://static.toiimg.com/photo/59217136.cms', 
              distance:'4', rating:4.3, veg:false,cost:1800 ,
            },
            {
              id:'7', name:'Adhil Hotel', img:'https:media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_366/RX_THUMBNAIL/IMAGES/VENDOR/2025/1/21/66bebcda-1c9c-46ac-ab0b-a4d7828eca8c_1030891.JPG', 
              distance:'6.5', rating:3.9, veg:false, cost:1300,
            },
            {
              id:'8', name:'The Kolis', img:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/27/d9/be/8f/family-chicken-platter.jpg', 
              distance:'5', rating:4.6, veg:false, cost:1400 ,
            },
           ]

           const[sortOrder, setSortOrder]=useState('');
           const[filterWithin5km,setFilterWithin5km]=useState(false);
           const [filterVeg,setFilterVeg]=useState(false);
           const[filterRating,setFilterRating]=useState(false);
           const[showDropDown,setShowDropdown]=useState(false);


           let filteredRestaurants=[...restaurants];

           if(filterWithin5km) filteredRestaurants=filteredRestaurants.filter(r =>r.distance<=5);
           if(filterVeg) filteredRestaurants=filteredRestaurants.filter(r=>r.veg);
           if(filterRating)filteredRestaurants=filteredRestaurants.filter(r=>r.rating>=4);


           if(sortOrder==="lowToHigh"){
            filteredRestaurants=filteredRestaurants.slice().sort((a,b)=>a.cost-b.cost);
           }
           else if (sortOrder==="highToLow") {
            filteredRestaurants=filteredRestaurants.slice().sort((a,b)=>b.cost-a.cost)
           }




         

       

  return (
    <>
    {/* <nav className='navbar navbar-expand-lg navbar-light bg-light px-5 shadow-sm ' style={{display:'flex', alignItems:'center', gap:'24px', padding:'10px 20px', position:"sticky", top:'0', zIndex:'1000'}}>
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
       <span className='ms-2 fw-bold px-5' style={{color:'orange',cursor:'pointer', color:'black', fontSize:'18px'}} onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')}>Shutterstock</span>
       </a>
        <span className=' nav-link fw-semibold ' style={{cursor:'pointer' ,color:'black', marginLeft:'300px', fontSize:'15px'}} onClick={search} onMouseEnter={(e)=>(e.target.style.color="orange")} onMouseLeave={(e)=>(e.target.style.color="black")}>🔍Search</span>

        <ul className='navbar-nav d-flex align-items-center gap-4 mb-0'>
          <li className='nav-items'>
            <span className='nav-link fw-semibold' style={{cursor:'pointer', marginLeft:'140px', color:'black', fontSize:'15px'}} onClick={offers} onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')}>％Offers</span>
          </li>
        </ul>

        <div className='sign'>
          <span className='' style={{color:'orange',cursor:'pointer',  marginLeft:'120px',color:'black', fontSize:'15px'}} onClick={()=> setShowLogin(true)}  onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')} >👨🏻‍💼Sign in</span>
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
            <div  style={{position:"relative", display:'inline-block', cursor:'pointer'}} onClick={()=>navigate('/cartpage')}>
              <div onMouseEnter={()=>setShowPopup(true)} onMouseLeave={()=>setShowPopup(false)} style={{display:'flex', alignItems:'center', color:'block', }}>
                <span style={{marginLeft:'100px',padding:'2px 4px', borderRadius:'4px'}}></span>
                <span style={{ color:'black', fontSize:'15px'}} >Card</span>
                {cartCount >0 && (
                  <span style={{position:'absolute', top:'-5px', right:"-10px", color:'orange', padding:'2px 6px ', fontSize:'12px'}}>{cartCount}</span>
                )}
              </div>
              {showPopup && (
                <div style={{position:'absolute', top:"110%", right:'0',background:"white", border:"1px solid #ddd", borderRadius:'8px', padding:"20px", width:"200px", boxShadow:"0 4px 12px rgba(0,0,0,0.1)", zIndex:'100'}}>
                  <h4 style={{margin:0, fontWeight:'bold', color:'#333', }}>Card Empty</h4>
                  <p style={{margin:0, fontSize:'14px', color:'#666'}}>Good food is always cooking! Go ahed, order some yummy items from the menu.</p>
                </div>
              )}

            </div>

       </div>       
       
    </nav> */}
    <Navbar></Navbar>
    <div style={{fontSize:'bold', marginLeft:'150px',  marginTop:'50px'}}>
    <h3>What's on your mind</h3>


    </div>
    

  <div style={{display:'flex', gap:'20px', marginLeft:'150px'}}>
    {categories.map((cat,i)=>(

      <img key={i} src={cat.img} alt={cat.name} onClick={()=>navigate(`/category/${cat.name}`)} style={{cursor:'pointer', width:'150px', height:'150px',objectFit:'cover',}}/>
    ))}
  </div>


     <div style={{fontSize:'bold',  fontStyle:'italic',marginTop:'80px', marginLeft:'100px'}}>
      <h3>Restaurants with online food delivery in coimbatore</h3>
     </div>
     
     <div style={{marginTop:'30px', display:'flex'}}>
      
      <button style={{borderRadius:'10px',color:'white', backgroundColor:'gray', marginLeft:'140px', }}>filters ☰</button>
     
      
        <button style={{borderRadius:'10px', backgroundColor:'gray',color:'white', marginLeft:'40px' }}  onClick={()=>setShowDropdown(!showDropDown)}>SortBy</button>
       {/* {showDropDown && (
        <div style={{position:'absolute', marginTop:'40px', background:'white',  border:'1px solid #ddd', borderRadius:'8px', padding:'10px'}}>
          <p style={{cursor:'pointer', margin:'5px 0',}} onClick={()=>{setSortOrder("lowToHigh"); setShowDropdown(false)}}>Low to High</p>
          <p style={{cursor:'pointer', margin:'5px 0',}} onClick={()=>{setSortOrder("highToLow"); setShowDropdown(false)}}>High to Low</p>
          
        </div>
       )} */}

      {showDropDown && (
        <div style={{position:"absolute", top:'500px', left:'40px',background:'white', height:'200px', border:'1px solid #ddd', borderRadius:'12px', padding:'15px', width:'250px', boxShadow:'0px 4px 8px rgba(0,0,0,0.1)'}}>
          <div style={{display:'flex', justifyContent:'flex-end', }}>
            <button onClick={()=>setShowDropdown(false)} style={{border:'none', background:'transparent', cursor:'pointer', fontSize:'18px',}}>X</button>

          </div>
              <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
                <label>
                  <input type='radio'name='sort' checked={sortOrder==="lowToHigh"} onChange={()=>setSortOrder("lowToHigh")}/>
                  Cost: Low To High
                </label>
                <label>
                  <input type='radio'name='sort' checked={sortOrder==="highToLow"} onChange={()=>setSortOrder("highToLow")}/>
                  Cost: High To Low
                </label>
              </div>
              <button onClick={()=>setShowDropdown(false)} style={{marginTop:'15px', width:'100%', background:'orange', color:'white', border:'none', borderRadius:'8px', padding:'10px', fontWeight:'bold', cursor:'pointer'}}>
               Apply
                </button>
        </div>
      )}



        <button style={{borderRadius:'10px', backgroundColor:'gray',color:'white', marginLeft:'40px' }}onClick={()=> setShowLogin(true)}>book a table</button>
        <button style={{borderRadius:'10px', backgroundColor:filterWithin5km ? 'green':'gray',color:'white', marginLeft:'40px' , cursor:'pointer',}} onClick={()=>setFilterWithin5km(!filterWithin5km)} >within5km</button>
       <button style={{borderRadius:'10px',  backgroundColor:filterRating ? 'green':'gray',color:'white', marginLeft:'40px', cursor:'pointer'}} onClick={()=>setFilterRating(!filterRating)}>Rating 4+</button>
        <button style={{borderRadius:'10px',  backgroundColor:filterVeg ? 'green':'gray', color:'white', marginLeft:'40px'}} onClick={()=> setFilterVeg(!filterVeg)} >Pure veg</button>
    
      </div>
            <div style={{display:'flex', flexWrap:'wrap', gap:'50px', padding:'20px',marginLeft:'100px', marginTop:'40px'}}>
            {filteredRestaurants.length >0 ? (
              filteredRestaurants.map((res)=> (
              <div key={res.id}  style={{width:'230px', border:'1px solid #ddd', borderRadius:'10px', overflow:'hidden', cursor:'pointer' }}onMouseEnter={(e)=>{ e.currentTarget.style.transform="scale(1.07)"; e.currentTarget.style.boxShadow="0 6px 20px rgba(0,0,0,0.1)"}} onMouseLeave={(e)=>{ e.currentTarget.style.transform='scale(1)';e.currentTarget.style.boxShadow="none"}}  onClick={()=>navigate(`/restaurant/${res.id}`)}>
                <img src={res.img} alt={res.name} style={{width:'100%', height:'150px', objectFit:'cover'}}/>
                <div style={{padding:'10px'}}>
                  <h4>{res.name}</h4>
                  <p style={{fontWeight:'bold'}}>⭐{res.rating} | {res.distance} km </p>
                  <p style={{fontWeight:'bold'}}>{res.cost} for two </p>
                   <p>{res.veg}</p>
                  
        
          
                </div>
              </div>

              ))
            ):(
              <p>No restaurants match Your fillters</p>

            )}
           
           </div> 




          


           {/* <div className='grid gird-cols-4 gap-6 p-6'>
            {restaurants.map((res)=>(
              <Link to={`/restaurant/${res.id}`} key={res.id}>
                <div className='border rounded-xl shadow-lg hover:scale-105 transition'></>
              </Link>
            ))}
           </div> */}

        < div style={{display:'flex'}} >

        
        <img src='https://b.zmtcdn.com/data/o2_assets/70b50e1a48a82437bfa2bed925b862701742892555.png' style={{height:"50px", width:'50px', marginTop:'150px', marginLeft:'450px'}}/>
        
        <img src='https://b.zmtcdn.com/data/o2_assets/b4f62434088b0ddfa9b370991f58ca601743060218.png' style={{height:'200px', width:'200px', marginLeft:'500px',marginTop:'70px' }}></img>
        </div>


           <div className='content' style={{display:'flex',}}>


            <img src='https://b.zmtcdn.com/data/o2_assets/110a09a9d81f0e5305041c1b507d0f391743058910.png' style={{height:'240px', width:'240px', marginTop:'120px', marginLeft:'200px'}}/>
                <div style={{ }}> 
               <h3 style={{marginLeft:'120px', fontSize:'45px',color:'hotpink'}} >Better Food For </h3>
               <h3 style={{marginLeft:'130px', fontSize:'45px',color:'hotpink'}} >More People</h3>
               <h5 style={{marginLeft:'120px', fontSize:'20px', color:'gray', marginTop:'30px'}}>For over a decade, we’ve enabled our</h5>
               <h5 style={{marginLeft:'120px', fontSize:'20px', color:'gray', }}>customers to discover new tastes,</h5>
               <h5 style={{marginLeft:'120px', fontSize:'20px', color:'gray', }}>delivered right to their doorstep</h5>
               </div>
               <img src='https://b.zmtcdn.com/data/o2_assets/316495f4ba2a9c9d9aa97fed9fe61cf71743059024.png' style={{height:'300px', width:'300px', marginLeft:'70px', marginTop:'50px'}}/>
               
            
           </div>
                  
              
                      




           <footer style={{backgroundColor:'#ffffff33', padding:'40px,20px', borderTop:"1px soild #ddd", display:'flex', marginTop:'200px'}}>
                <div style={{  justifyContent:'space-between', maxWidth:'1200px', margin:'0 auto', marginLeft:'100px'}}>
                    <img src='https://www.shutterstock.com/image-vector/food-logo-label-company-grocery-600w-2336644011.jpg' style={{width:'100px'}}/>
                      <p style={{fontSize:'14px', color:'#555', marginTop:'10px',}}>@ 2025 Shutterstock</p>
                </div>

                <div style={{flex:'1 1 150px', marginBottom:'20px' , marginLeft:'300px'}}>
                    <h4 style={{fontWeight:"bold", marginBottom:'10px'}}>Company</h4>
                    <ul style={{listStyle:'none', padding:'0', lineHeight:'1.8'}}>
                        <li>About Us</li>
                        <li>Shutterstock One</li>
                        <li>Careers</li>
                        <li>Team</li>
                        <li>Shutterstock Corporate</li>
                    </ul>
                </div>
                <div style={{flex: '1 1 150px', marginBottom:'20px'}}>
                    <h4 style={{fontWeight:'bold', marginBottom:'20px'}}>Legal</h4>
                    <ul style={{listStyle:'none', padding:'0', lineHeight:"1.8"}}>
                        <li>Terms & Conditions</li>
                        <li> Cookie policy</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

                <div style={{flex: '1 1 150px', marginBottom:'20px'}}>
                    <h4 style={{fontWeight:'bold', marginBottom:'20px'}}>Contact Us</h4>
                    <ul style={{listStyle:'none', padding:'0', lineHeight:"1.8"}}>
                        <li>Help & Support</li>
                        <li> Partner with us</li>
                        <li>Ride with us</li>
                    </ul>
                </div>



                <div style={{flex:'1 1 150px', marginBottom:'20px'}}>

                <h4 style={{fontWeight:'bold', marginBottom:'10px'}}>Social Links</h4>
                <div style={{display:'flex', gap:'10px', }} >
                    <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/LinkedIn_logo_initials.png/960px-LinkedIn_logo_initials.png" style={{height:'10px', width:'10px'}}></img></a>
                    <a href="#"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuH7c5cLpGehi0b4iQk90fXUzC9p7Ebla13w&s" style={{height:'10px', width:'10px'}}></img></a>
                    <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Facebook_Logo_2023.png" style={{height:'10px', width:'10px'}}></img></a>
                    <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Logo_of_Twitter.svg/1200px-Logo_of_Twitter.svg.png" style={{height:'10px', width:'10px'}}></img></a>
                </div>


                </div>

             </footer>



















       


    
    </>
  )
}





































