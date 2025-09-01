import React from "react";
import {createContext,useState, useContext} from "react";

 export const CartContext=createContext();

export function CartProvider ({children}){
    const [cart,setCart]=useState([]);
    const[cartItems, setItems]=useState([])


    const addToCart=(item)=>{
        setCart((prevCart)=> {
            const exist=prevCart.find((x)=>x.id===item.id);

            if (exist){
                return prevCart.map((x)=>x.id===item.id ? {...x,qty:x.qty+1}:x);
            }
            return[...prevCart,{...item,qty:1}];


        });
    };

    const updateQty=(id,qty)=>{
        setCart((prevCart)=>prevCart.map((x)=>x.id===id?{...x,qty:qty>0 ? qty:1}:x));
    };


    // const removeFromCart =(id)=>{
    //     setCart((prevCart)=>prevCart.filter((i)=>i.id !==id));
    // };
    
    const removeFromCart =(id)=>{
        setCart((prevCart)=>{
            const existingItem=prevCart.find((item)=>item.id===id);

            if(existingItem){
                if(existingItem.qty>1){
                    return prevCart.map((item)=>item.id===id ? {...item,qty:item.qty-1}:item);

                } else{
                    return prevCart.filter((item)=>item.id !==id)
                }
            }
            return prevCart;
        })
    }
     const clearCart=()=>{
        setCart([]);
     }
     const cartCount=cartItems.length;
      

     return(
        <CartContext.Provider value={{cart,addToCart,updateQty,removeFromCart,clearCart, cartItems,cartCount}}>{children}</CartContext.Provider>
     );

}


export const useCart=()=>useContext(CartContext)