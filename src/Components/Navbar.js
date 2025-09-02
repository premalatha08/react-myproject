import React, { useEffect } from "react";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Offcanvas from 'react-bootstrap/Offcanvas';
import { CartContext } from "../context/CartContext";



export default function Navbar(){
    const navigate=useNavigate()
              const [showLogin,setShowLogin]=useState(false);
              const [showPopup,setShowPopup]=useState(false);
              const [isHover,setIsHover]=useState(false);
              const {cart}=useContext(CartContext)
              const [phone,setPhone]= useState("");
              const[savedPhone,setSavedPhone]=useState(null)
              const [isLoggedIn, setIsLoggedIn]=useState("false");
              const [isMobile,setIsMobile]=useState(window.innerWidth<768);

              const [width,setWidth]=useState(window.innerWidth);

              const isTablet=width>=768 && width<992;
                        
                         
                            const cartCount=cart.reduce((acc,item)=>acc+item.qty,0)

               const search=()=>{
        navigate('/Searchpage')

       }
       const offers=()=>{
        navigate('/Offers')
       }
  

       useEffect(()=>{
        const storedPhone=localStorage.getItem("phone");
        if(storedPhone && storedPhone.trim()!==""){
          
           setSavedPhone(storedPhone);
        }
       }, []);

        const handleLogin=()=>{
          if(phone.trim() !==""){
            localStorage.setItem("phone",phone);
            setSavedPhone(phone);
          } else {
            alert("please enter a valid phone number")
          }
        }
        useEffect(()=>{
          const handleResize=()=>{
            setIsMobile(window.innerWidth<768);
          }
          window.addEventListener("resize", handleResize);
          return()=>
            window.removeEventListener("resize", handleResize);
        },[]);
     
    return(

    //  <div className='navbar navbar-expand-lg navbar-light bg-light px-5 shadow-sm ' style={{display:'flex', alignItems:'center', gap:'24px', padding:'10px 20px', position:"sticky", top:'0', zIndex:'1000'}}>
    //         <div className='container-fluid d-flex align-items-center justify-content-between '>
             
    //          <div style={{position:'relative',display:'inline-block', cursor:'pointer', margin:'10px'}} onMouseEnter={()=>setIsHover(true)}onMouseLeave={()=>setIsHover(false)}>
    //          <img src='https://www.shutterstock.com/image-vector/food-logo-label-company-grocery-600w-2336644011.jpg' alt='logo' style={{height:'70px', width:'100px'}}/>
    //          {isHover && (
    //          <div style={{position:'absolute', bottom:'-25px', left:'50%', transform:'translateX(-50%)', backgroundColor:'white', color:'orangered', padding:'2px 5px', borderRadius:'5px', boxShadow:'0 0 5px', fontSize:'14px', whiteSpace:'nowrap',}}>
    //             Shutterstock
    //          </div>
                 
    //          )}
    //          </div>
    //          <div className="d-flex flex-nowrap overflow-auto">
             
    //         <span className='ms-2 fw-bold px-5' style={{color:'orange',cursor:'pointer', color:'black'}} onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')}>Shutterstock</span>
            
    //          <span className=' nav-link fw-semibold ' style={{cursor:'pointer' , marginLeft:'300px'}} onClick={search} onMouseEnter={(e)=>(e.target.style.color="orange")} onMouseLeave={(e)=>(e.target.style.color="black")}>🔍Search</span>
     
    //          <ul className='navbar-nav d-flex align-items-center gap-4 mb-0'>
    //            <li className='nav-items'>
    //              <span className='nav-link fw-semibold  ' style={{cursor:'pointer', marginLeft:'140px', color:'black'}} onClick={offers} onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')}>％Offers</span>
    //            </li>
    //          </ul>
     
    //          <div className='sign'>
            
                  

    //            <span className='' style={{color:'orange',cursor:'pointer',  marginLeft:'120px',color:'black'}} onClick={()=> setShowLogin(true)}  onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')} >👨🏻‍💼Sign in</span>        
                 
    //          </div>
    //          <Offcanvas show={showLogin} onHide={()=>setShowLogin(false)} placement ="end">
    //                  <Offcanvas.Header closeButton>
    //                      <Offcanvas.Title>Login</Offcanvas.Title>
    //                  </Offcanvas.Header>
    //                  <Offcanvas.Body>
    //                      <p>or create an account</p>
    //                      <input type='tel' placeholder='phone number' className='form-control mb-3' value={phone} onChange={(e)=>setPhone(e.target.value)}/>
    //                      <div style={{background:'orange', color:'white', textAlign:'center', padding:'10px', borderRadius:'5px', cursor:'pointer'}} onClick={handleLogin}>Login</div>
                         
    //                      <small className='text-muted d-block mt-2'>
    //                          By clicking on Login, I accept the Terms& Conditions & Privacy
    //                      </small>
                     
    //                  </Offcanvas.Body>
     
    //              </Offcanvas>
    //              <div  style={{position:"relative", display:'inline-block', cursor:'pointer'}}  onClick={()=>navigate('/cartpage')}>
    //                <div onMouseEnter={()=>setShowPopup(true)} onMouseLeave={()=>setShowPopup(false)} style={{display:'flex', alignItems:'center', color:'block', }}>
                     
    //                  <span style={{ color:'black',marginLeft:'100px',}}>Card</span>
    //                  {cartCount >0 && (
    //               <span style={{position:'absolute', top:'-5px', right:"-20px", color:'white', background:'orange', borderRadius:'50%', padding:'2px 6px ', fontSize:'12px'}}>{cartCount}</span>
    //             )}
    //                </div>
    //              </div> 
    //              </div> 
    //              </div>   
    //         </div>       
            
    
    <nav style={{display:'flex', alignItems:'center',padding:isMobile ? "6px 10px":"16px 16px", width:'100%',maxWidth:'100%', left:0, right:0, justifyContent:'space-between', backgroundColor:'#f8f9fa', boxShadow:'0 2px 6px', position:'sticky', top:0, zIndex:'1000'}}>
              
              <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
                 <div style={{position:'relative',display:'inline-block', cursor:'pointer', margin:'10px'}} onMouseEnter={()=>setIsHover(true)}onMouseLeave={()=>setIsHover(false)}>
                <img src='https://www.shutterstock.com/image-vector/food-logo-label-company-grocery-600w-2336644011.jpg' alt='logo' style={{width:isMobile ? "25px":"100px", height:isMobile ? "25px":"70px", }}/>
                {isHover && (
             <div style={{position:'absolute',  bottom:'-25px', left:'50%', transform:'translateX(-50%)', backgroundColor:'white', color:'orangered', padding:'2px 5px', borderRadius:'5px', boxShadow:'0 0 5px', fontSize:'14px', whiteSpace:'nowrap',}}>
                Shutterstock
              </div>
                )}
                </div> 
                </div>
            
                <span  style={{fontSize:isMobile ? "14px":"18px",cursor:'pointer', color:'black',fontWeight:'bold', marginLeft:isMobile ?"0px":"50px"}} onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')}>Shutterstock</span>
          
              

               {!isMobile && (

                <span   style={{cursor:'pointer' , flex:1,marginLeft:isTablet ?"100px":"600px" }} onClick={search} onMouseEnter={(e)=>(e.target.style.color="orange")} onMouseLeave={(e)=>(e.target.style.color="black")}>🔍Search</span>

               )}

               <div style={{display:'flex', alignItems:'center', gap:isMobile ? "5px":"70px", }}>
                <span className="d-none d-md-block" style={{cursor:'pointer', fontSize:isMobile ? "12px" :"16px", color:'black'}} onClick={offers} onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')}>％Offers</span>
                
                <span className='ms-md-3 ' style={{color:'black',cursor:'pointer',  fontSize:isMobile ? "12px" :"16px", color:'black'}} onClick={()=> setShowLogin(true)}  onMouseEnter={(e)=>(e.target.style.color='orange')} onMouseLeave={(e)=>(e.target.style.color='black')} >👨🏻‍💼Sign in</span>        
                 
            
            <Offcanvas show={showLogin} onHide={()=>setShowLogin(false)} placement ="end">
                    <Offcanvas.Header closeButton>
                        <Offcanvas.Title>Login</Offcanvas.Title>
                  </Offcanvas.Header>
                    <Offcanvas.Body>
                        <p>or create an account</p>
                        <input type='tel' placeholder='phone number' className='form-control mb-3' value={phone} onChange={(e)=>setPhone(e.target.value)}/>
                       <div  style={{background:'orange', color:'white', textAlign:'center', padding:'10px', borderRadius:'5px', cursor:'pointer'}} onClick={handleLogin}>Login</div>
                         
                         <small className='text-muted d-block mt-2'>
                              By clicking on Login, I accept the Terms& Conditions & Privacy
                        </small>
                     
                    </Offcanvas.Body>
     
                </Offcanvas>
                <div  style={{position:"relative", display:'inline-block', cursor:'pointer'}}  onClick={()=>navigate('/cartpage')}>
                 <div onMouseEnter={()=>setShowPopup(true)} onMouseLeave={()=>setShowPopup(false)} style={{display:'flex', alignItems:'center', color:'block', }}>
                     
                     <span style={{ color:'black',}}>Card</span>
                    {cartCount >0 && (
                 <span style={{position:'absolute', top:'-5px', left:"-20px", color:'white', background:'orange', borderRadius:'50%', padding:'2px 6px ', fontSize:'12px'}}>{cartCount}</span>
               )}
                   </div>
                  </div> 

                    
               </div>
              


    </nav>

                )

}