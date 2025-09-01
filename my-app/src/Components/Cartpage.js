import React, { useEffect, useState } from 'react';
import {useCart} from "../context/CartContext";
import Navbar from './Navbar';

export default function Cartpage () {

    const {cart,addToCart,removeFromCart,clearCart}=useCart();
    const [step,setStep]=useState('cart');
    const [showCheckout, setShowCheckout]=useState(false);


    const [user,setUser]=useState({name: "", phone:''});

     
     const[address,setAddress]=useState(""); 
    
     const[paymentMethod,setPaymentMethod]=useState(""); 

     
     
     
    useEffect(()=>{
        const savedUser=localStorage.getItem("user");
        const savedAddress=localStorage.getItem("address");
        const savedPayment =localStorage.getItem("paymentMethod");

        if (savedUser){
            try{
            setUser(JSON.parse(savedUser));
        } catch(error){
            console.error("invalid user JSON:", error);
            localStorage.removeItem("user")

        }
    }
        if (savedAddress){
            setAddress(savedAddress);
    }
        if(savedPayment){
            setPaymentMethod(savedPayment);
        }
    }, []);
    useEffect(()=>{
        if(user){
        localStorage.setItem("user", JSON.stringify(user));
        }
    },[user] )

     useEffect(()=>{
        if(address){
        localStorage.setItem("address", JSON.stringify(address));
        }
    },[address] )
      
     useEffect(()=>{
        if(paymentMethod){
        localStorage.setItem("paymentMethod", JSON.stringify(paymentMethod));
        }
    },[paymentMethod] );
       useEffect(()=>{
        if(step==='confirmed'){
            const timer=setTimeout(()=>{
                window.location.href="/"
            }, 3000);
            return()=>clearTimeout(timer);
            
        }
       }, [step])
       

    




    const total=cart.reduce((acc,item)=>acc+item.price*item.qty,0);
    const deliveryFee=40;
    const grandTotal=total+deliveryFee;


    
  return (
    <>
       <Navbar/>
      <div style={{display:'flex', padding:'20px', gap:'20px',width:'1200px', marginTop:'50px' }}>
          
     <div style={{flex:2, background:'#fff', padding:'20px', borderRadius:'10px', boxShadow:'0 2px 6px rgba(0,0,0,0.1)', marginLeft:'50px', marginTop:'50px'}}>
            <h2>Your Cart</h2>
            {
                cart.length===0 ?(
                    <p>No item in cart</p>
                ) :(
                    cart.map((item)=>(
                        <div key={item.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid #ddd', padding:'10px 0'}}>
                            <div>
                                <h4>{item.title}</h4>
                                <p style={{fontSize:'14px', color:'gray',}}>{item.name}</p>
                                <p>{item.price}</p>
                            </div>
                  <div style={{display:'flex', alignItems:'center', gap:'10px',}}>
                                <button onClick={()=>removeFromCart(item.id) } style={{padding:'5px 10px'}}>-</button>
                                <span>{item.qty}</span>
                                <button onClick={()=>addToCart({...item,qty:1})}>+</button>
                            </div>
                        
                        </div>
                    ))
                )
            }
            {cart.length>0 && (
                <div style={{marginTop:'20x,', borderTop:'1px solid #ddd', paddingTop:'10px'}}>
                
                    <p>Delivery Fee: ₹{deliveryFee}</p>
                    <h3>To pay:₹{grandTotal}</h3>
                </div>
            )

        }

              {cart.length>0 && step==="cart" && (
  <button onClick={()=>setStep("login")} style={{width:'100%',padding:'12px', background:'orange', color:'#fff', border:'none', borderRadius:"8px", fontsize:'16px'}}>To Place Order</button>
              )}
              
              

        </div> 
                {step==='login' && (
                <div className='card p-4 shadow-lg'>
                    <h3 className='text-xl font-bold mb-4' style={{padding:'10px', background:'green', color:'white'}}>Login</h3>
                    <input type='text' placeholder='Enter Name' value={user.name} onChange={(e)=>setUser({...user,name:e.target.value})} className='border p-2 mb-2 w-full'/>
                    <input type='text' placeholder='Enter Phone Number' value={user.phone} onChange={(e)=>setUser({...user,phone:e.target.value})} className='border p-2 mb-2 w-full'/>
                <button onClick={()=>{ if(!user.name || !user.phone){alert("Please fill all fields before Login!");
                    return;
                }
                    localStorage.setItem("user", JSON.stringify(user));
                    setStep ("address"); 
                                  }} className="px-4 py-2 rounded" >Login</button>
                </div>
               )}


               {step==="address" && (
                <div className='card p-4' shawdow-lg>
                    <h2 className='text-xl font-bold mb-4'>
                        Welcome, {user.name || "Guest"}
                    </h2>
                    <textarea  placeholder='Enter Delivery Address' value={address} onChange={(e)=>{setAddress(e.target.value)}} className='bporder p-2 mb-2 w-full'/> 
                        <button onClick={()=>{ if(!address){alert("Please Enter the Delivery address");
                            return;
                        }
                            localStorage.setItem("address", address);
                            setStep("payment");
                        }} className=' px-4 py-2 rounded' style={{background:'green', color:'white'}}>Save address</button>
                </div>

               )}

               {step==="payment" && (
                <div>
                    <h2 className='text-xl font-bold mb-4'>Choose Payment Method</h2>
                    <div className='space-y-3'>
                        <label className='flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:g=bg-gray-100'>
                            <input type='radio' name='payment' value='cod' onClick={()=>alert("Order placed with COD")} onChange={()=>setPaymentMethod("cod")} className='h-5 w-5 text-green-500'/>
                            Cash On Delivery
                        </label>

                        <label className='flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:g=bg-gray-100'>
                            <input type='radio' name='payment' value='online' onClick={()=>setStep("qr")} onChange={()=>setPaymentMethod("online")} className='h-5 w-5 text-green-500'/>
                        Online Payment
                        </label>
                    </div>  
                </div>
               )}
               {step ==="qr" && (
                <div>
                    <h3>Scan to Pay</h3>
                    <img src='https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/QR_code_for_mobile_English_Wikipedia.svg/800px-QR_code_for_mobile_English_Wikipedia.svg.png' alt='Qr ' style={{width:'200px', height:'200px'}}/>
                    <br/>
                    <button onClick={()=>{setPaymentMethod("Online"); setStep("confirmed");}}>
                        Confirm Payment
                    </button>
                </div>
               )}


                {step==="confirmed" && (
                    <div style={{textAlign:'center', padding:'50px', fontSize:'24px', marginTop:'50px', color:'green', fontWeight:'bold'}}>
                        Your Order is Confirmed.
                        <p className='mb-4'>Thank You For your order</p>
                    </div>
                )}


        
    </div>

    
    </>
  )
}
