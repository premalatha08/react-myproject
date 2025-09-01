import { useParams } from "react-router-dom";
import { use, useState } from "react";
 import  Offcanvas  from 'react-bootstrap/Offcanvas';
 import {FaStar, FaPhone, FaMapMarkerAlt, FaCalendarAlt} from 'react-icons/fa'

export default function CardDetails(){
    const {id}=useParams();
    const [showLogin,setShowLogin]=useState(false);
        const [showCall, setShowCall]=useState(false);
        const [showCard, setShowCard]=useState(true);
       

    const data={
       1: {
            title:'Tempt Asian',
            dine:'Dineout',
            cuisine:"Chinese, North Indian",
            rating:'4.1 in Google',
            price:'1600 for two',
            location:'422,Nanjappan Road, Coimbatore',
            image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDtDFY9grhB0qhYZdv215nPQ0WS3WtKJPgOA&s',
        },
       2:  {
            title:'Treat',
            dine:'Dineout',
            cuisine:"Chinese, North Indain",
            rating:'4.6 in google',
            price:'2000 for two',
            location:'422,Nanjappan Road, Coimbatore, Coimbatore',
            image:'https://dineout-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/v1675426248/5f2ff7396269990ed2b45a087ec5b819.webp'
        },

       3: {
            title:'Adyar Anandha Pavan',
            dine:'Dineout',
            cuisine:"Pure Veg Sounth And North Indian",
            rating:' 3.8 in Google',
            price:'2000 for two',
            location:'Gandhipuram, Coimbatore',
            image:'https://images.unsplash.com/photo-1536305030588-45dc07a2a372?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5kaWFuJTIwcmVzdGF1cmFudHxlbnwwfHwwfHx8MA%3D%3D',
        },
       4: {
            title:'Aroma',
            dine:'Dineout',
            cuisine:"North Indian ",
            rating:'in Google',
            price:'',
            location:'Gandhipuram, Coimbatore',
            image:'https://t3.ftcdn.net/jpg/06/16/76/82/360_F_616768233_deXZC7jxdv5Li0LkWusGcm2dLYDTcl7I.jpg',
        },
       5: {
            title:'Aachis',
            dine:'Dineout',
            cuisine:"Sounth and North Indian ",
            rating:'4.1 in Google',
            price:'1600 for two',
            location:'Gandhipuram, Coimbatore',
            image:'https://www.architectandinteriorsindia.com/cloud/2023/09/06/Dlgx3rR3-KhiKhi_11-1200x1269.jpg'
        },
       6: {
            title:'Siva Hotel',
            dine:'Dineout',
            cuisine:"South And North Indian",
            rating:'4.1 in Google',
            price:'1800 for two',
            location:'100 feet Road, Coimbatore',
            image:'https://im.whatshot.in/img/2023/Oct/istock-866775968-1697179148.jpg',
        },
       7: {
            title:'Burger King',
            dine:'Dineout',
            cuisine:"Pizzas, Burger",
            rating:'3.9 in Google',
            price:'1600 for two',
            location:', Coimbatore',
            image:'https://dineout-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/v1695938452/d9d4fc1e9e4460ca3e60d00a25da6f39.jpg'
        },
       8: {
            title:'KFC Chicken',
            dine:'Dineout',
            cuisine:"KFC Special fried chicken",
            rating:'3.9in Google',
            price:'1600 for two',
            location:'100 feet road, Rs puram, Coimbatore',
            image:'https://dineout-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/v1695938452/d9d4fc1e9e4460ca3e60d00a25da6f39.jpg'
        },
       9: {
            title:'AXN Biryani',
            dine:'Dineout',
            cuisine:"Mutton & Chicken",
            rating:'3.9 in Google',
            price:'1660 for two',
            location:', Coimbatore',
            image:'https://images.unsplash.com/photo-1536305030588-45dc07a2a372?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5kaWFuJTIwcmVzdGF1cmFudHxlbnwwfHwwfHx8MA%3D%3D'
                
        },
        
        
    };

    const card = data[id];
    if(!card) return <h2>Card not found</h2>


    return(
        <>
         <nav className='navbar navbar-expand-lg navbar-light  px-4 position-sticky' style={{backgroundColor:'white',  border:'1px black'}} >
        <div className='container-fluid d-flex align-items-center justify-content-between py-2'>
        <div className='d-flex align-items-center' style={{marginLeft:'180px', cursor:'pointer'}} >
            <img src='https://www.shutterstock.com/image-vector/food-logo-label-company-grocery-600w-2336644011.jpg' alt='logo' style={{height:'60px',borderRadius:'10px'}} className='me-3' />
            <span style={{color:'orange', fontWeight:'bold', fontSize:'18px'}} >shutterstock</span>
            
             <input type='text' placeholder='Search for restaurant and food                                                    🔍 ' style={{marginLeft:'100px', padding:'10px', width:'500px', background:'whitesmoke', cursor:'pointer'}}  />
            <img src='https://static.vecteezy.com/system/resources/previews/007/407/996/non_2x/user-icon-person-icon-client-symbol-login-head-sign-icon-design-vector.jpg' style={{height:'50px', marginLeft:'100px'}}/> 
        </div>

        </div>

    </nav>
           <div style={{padding:'20px'}}>
            <h2 style={{marginLeft:'100px', marginTop:'50px', fontWeight:'bold', fontSize:'50px'}}>{card.title}</h2>
            <h5 style={{marginLeft:'150px', marginTop:'30px'}}>{card.cuisine}</h5>

            <div style={{position:'relative', marginBottom:'20px', marginTop:'30px'}}>
                <img src={card.image}  style={{width:'90%', borderRadius:'8px', height:'400px', marginLeft:'70px'}}/>
                <div style={{position:'absolute',top:'100px', marginRight:'100px' ,background:'white', padding:'10px', marginLeft:'250px', borderRadius:'8px'}}>
                    <p>⭐{card.rating}, {card.price}</p>
                    <p>{card.location}</p>
                    <p style={{color:'lightseagreen', cursor:'pointer',}} data-bs-toggle="collapse" data-bs-target="#timingCard">
                       <span style={{color:"gray", marginLeft:'10px'}}>Open Now.</span>
                          Open Till 11:59PM<i className='ms-2 bi bi-chevron-down'></i>
                    </p>
                    {showCard && (
          <div className='collapse' id='timingCard' style={{position:'fixed', top:'0', right:"0", height:'100%', width:'300px', backgroundColor:'white',zIndex:'1050'}}>
            <button type='button' className='btn-close ms-auto d-block' aria-label='Close' onClick={()=>setShowCard(false)} style={{position:'absolute', top:'15px', right:'15px'}}></button>
           <h6 className='fw-bold'>Oulet Timings</h6>
            <ul className='list-unstyled mt-3'>
              <li style={{marginBottom:"40px",marginLeft:'30px'}}><strong>Monday</strong>- MinNight-11:59PM</li>
              <li style={{marginBottom:"40px",marginLeft:'30px'}}><strong>Tuesday</strong>- MinNight-11:59PM</li>
             <li style={{marginBottom:"40px",marginLeft:'30px'}}><strong>Wednesday</strong>- MinNight-11:59PM</li>
              <li style={{marginBottom:"40px",marginLeft:'30px'}}><strong>Thursday</strong>- MinNight-11:59PM</li>
          <li style={{marginBottom:"40px",marginLeft:'30px'}}><strong>Friday</strong>- MinNight-11:59PM</li>
          <li style={{marginBottom:"40px",marginLeft:'30px'}}><strong>Saturday</strong>- MinNight-11:59PM</li>
           <li style={{marginBottom:"40px",marginLeft:'30px'}}><strong>Sunday</strong>- MinNight-11:59PM</li>



            </ul>
          </div>

           )}

           <div  style={{padding:'20px'}}>
            <button className='book-table-btn' onClick={()=> setShowLogin(true)} style={{background:'orangered', color:'white', padding:'5px 10px', borderRadius:'10px', cursor:'pointer', display:'inline-flex'}}>
                 📅Book Table
            </button>{""}
            <button className='call-btn' onClick={()=>setShowCall(true)} style={{background:'orangered', color:"white", padding:'4px 10px', borderRadius:'10px', marginLeft:'20px', cursor:'pointer', display:'inlie-block'}} >
                  📞 Call
            </button>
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

                <Offcanvas show={showCall} onHide={()=>setShowCall(false)} placement='top' style={{padding:'8px 8px', marginLeft:'200px', marginRight:'200px', marginTop:'300px' }}>
                    <Offcanvas.Header closeButton>
                        <Offcanvas.Title>
                            Call Restaurants
                        </Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body className="text-center">
                        <h5>📞 9360053746</h5>
                        <div style={{background:'orange', color:'white', padding:'10px', borderRadius:'5px', cursor:'pointer', display:'inline-block'}}>Call</div>

                    </Offcanvas.Body>

                </Offcanvas>
   




                    
                              <button className='direction' style={{backgroundColor:'orangered',marginLeft:'25px', borderRadius:"10px",}}><FaMapMarkerAlt/>Direction</button>
                            
                              
                    </div>

       
       </div>
       </div>
                </div>
        

        </>
    )

}