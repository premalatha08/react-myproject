import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import   { useContext } from "react";
import {CartContext, useCart} from "../context/CartContext"
import Navbar from '../Components/Navbar';


export default function RestaurantDetails(){

   console.log('RestaurantDetails loaded')
    const {id}=useParams();
    const {addToCart}=useContext(CartContext);
    const navigate=useNavigate();

    const[message,setMessage]=useState("");
    const [showViewCart,setShowViewCart]=useState(false);
    const [popup,setPopup]=useState(false);


  const restaurantData=[
     {
        id:1,
        title:'Pizza Hut',
        rating:'4.3',
        cuisine:'Pizza, Burger',
        time:'35-40min',
        menu:[
            {
                id:101, name:'Margherita',title:'Pizza Hut', price:169,img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/4/17/ef2f1053-c8e3-4072-aaa7-4539a67c8554_e8da5065-4d03-47d7-bad7-5413398a1564.jpg_compressed'
            },
            {
                id:102, name:'BBQ Chicken',title:'Pizza Hut', price:259, img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2025/4/17/ee9985e4-828b-4a0e-b99b-656442e80877_7492ef8f-5b57-4ca4-86e6-4a8981c38510.jpg_compressed'
            },
            {
                id:103, name:'Farm House ',title:'Pizza Hut', price:319, img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2025/4/17/92cfd7cf-0504-4444-befc-ff4aee0486cd_bac2d634-a13d-4cc3-828e-b2ad12dc73c0.jpg_compressed'
            },
            {
                id:104, name:'Farmgouse',title:'Pizza Hut', price:299, img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/4/16/78bc0268-a19e-4c65-8ea2-4b4626898698_c52e5d95-51c4-4239-92b0-70b1ab93d12f.jpg_compressed'
            },
            
        ]
    },
     {
        id:2,
        title:'Urban Cafe',
        rating:'4.4',
        cuisine:'Veg Meals, Chinese',
        time:'40-50mins',
        menu:[
            {
                id:201, name:'Veg Noodles',title:'Urban Cafe', price:149, img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,e_grayscale,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/1/9/0d337ef8-f108-4050-878f-f76d8d227779_474c2276-377d-4d53-8e3b-450e57b8c08a.jpg_compressed'
            },
            {
                id:202, name:' Veg Fried Rice',title:'Urban Cafe', price:179, img:'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/ffc745561a854beeacb97cee11559426'
            },
            {
                id:203, name:' Manchurian', title:'Urban Cafe',price:189, img:'https://media.istockphoto.com/id/1334115358/photo/cabbage-manchurian.jpg?s=612x612&w=0&k=20&c=lZvW1lWr03mQszDbx4v59IAnxWacQ_Ti275hjj18hcE='
            },
            {
                id:204, name:'Spring Roll',title:'Urban Cafe', price:129, img:'https://static.vecteezy.com/system/resources/thumbnails/025/187/755/small/fresh-vegetarian-spring-rolls-a-healthy-and-savory-appetizer-plate-generated-by-ai-photo.jpg'
            },
            
        ]
    },
     {
        id:3,
        title:'Burger House',
        rating:'3.8',
        cuisine:'Burger, Pizza',
        time:'30-35 mins',
        menu:[
            {
                id:301, name:'Veg Burger',title:'Burger House', price:140,img:'https://www.vegrecipesofindia.com/wp-content/uploads/2020/12/burger-recipe-1.jpg'
            },
            {
                id:302, name:'Cheese Burger', title:'Burger House',price:200, img:'https://media.istockphoto.com/id/1438143625/photo/double-cheese-beef-burger-with-kitchen-background.jpg?s=612x612&w=0&k=20&c=ZApLb9V7HEHcCa12vKG_4x2314tYUML3CLofF_KBMM4='
            },
            {
                id:303, name:' French Fries',title:'Burger House', price:110, img:'https://media.istockphoto.com/id/614420426/photo/basket-of-french-fries.jpg?s=612x612&w=0&k=20&c=o6IZg_NPJkOaICTa883jd49BwZvvI7wlP6SnjhyxqsI='
            },
            {
                id:304, name:'Peri peri fires',title:'Burger House', price:150, img:'https://rppizzeria.com/web/image/product.template/206/image_1024?unique=142cabe'
            },
            
        ]
    },
     {
        id:4,
        title:'Belgian Waffle',
        rating:'4.6',
        cuisine:'Dessarts, Waffle',
        time:'25-30 mins',
        menu:[
            {
                id:401, name:'Nutella Waffle(Ice)', title:'Belgian Waffle',price:179, img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6kUrRyKj9H6Zr1CFuVH_-qdDqfvuaSm7DMQ&s',
            },
            {
                id:402, name:'Strawberry Waffle',  title:'Belgian Waffle',price:189,img:'https://t4.ftcdn.net/jpg/01/89/78/15/360_F_189781543_EpHDnqryinw4fBlU1L3L0YgLdYUxedfi.jpg',
            },
            {
                id:403, name:'Chocolate Waffle', title:'Belgian Waffle', price:159, img:'https://www.designeatrepeat.com/wp-content/uploads/2024/11/chocolate-chip-waffles-featured.jpg',
            },
            {
                id:404, name:'Belgians  coffee',  title:'Belgian Waffle',price:149,img:'https://mytastycurry.com/wp-content/uploads/2020/04/Cafe-style-cold-coffee-with-icecream.jpg',
            },
            
        ]
    },
     {
        id:5,
        title:'Sardar Restaurant',
        rating:'4.1',
        cuisine:'Sounth Indian',
        time:'45-40  mins',
        menu:[
            {
                id:501, name:'Veg Pulao', title:'Sardar Restaurant', price:200, img:'https://www.indianveggiedelight.com/wp-content/uploads/2019/09/mushroom_biryani.jpg'
            },
            {
                id:502, name:'Veg Biryani',title:'Sardar Restaurant', price:110,img:'https://media.istockphoto.com/id/179085494/photo/indian-biryani.jpg?s=612x612&w=0&k=20&c=VJAUfiuavFYB7PXwisvUhLqWFJ20-9m087-czUJp9Fs=',
            },
            {
                id:503, name:' Onion Raita', title:'Sardar Restaurant',price:49,img:'https://cdn.foodfanatic.com/uploads/2013/09/cucumber-raita-photo-scaled.jpg',
            },
            {
                id:504, name:'Gulab Jamun',title:'Sardar Restaurant', price:79,img:'https://www.shutterstock.com/image-photo/sweet-gulab-jamun-served-white-260nw-2433484085.jpg'
            },
            
        ]
    },
     {
        id:6,
        title:'Ramesh Cafe',
        rating:'4.0',
        cuisine:'Tiffen, snacks',
        time:'',
        menu:[
            {
                id:601, name:'Masala Dosa ',title:'Ramesh Cafe', price:120, img:'https://static.toiimg.com/thumb/54289752.cms?imgsize=495844&width=800&height=800'
            },
            {
                id:602, name:'idli vada',title:'Ramesh Cafe', price:79, description:'',img:'https://thumbs.dreamstime.com/b/idli-vada-sambar-three-traditional-popular-south-indian-vegetarian-breakfast-lunch-items-62957608.jpg'
            },
            {
                id:603, name:'Filter coffee',title:'Ramesh Cafe', price:49, description:'',img:'https://www.thecaffeinebaar.com/cdn/shop/articles/Filter_1500x.jpg?v=1636717220'
            },
            {
                id:604, name:'Poori masala',title:'Ramesh Cafe', price:69, description:'',img:'https://www.indianhealthyrecipes.com/wp-content/uploads/2018/03/poori-masala-recipe.jpg'
            },
            
        ]
    },
     {  id:7,
        title:'Adhil Hotel',
        rating:'4.4',
        cuisine:'Non veg Melas',
        time:'20-25mins',
        menu:[
            {
                id:701, name:'Chicken biryani',title:'Adhil Hotel', price:189,img:'https://www.licious.in/blog/wp-content/uploads/2022/06/chicken-hyderabadi-biryani-01.jpg'
            },
            {
                id:702, name:'Mutton biryani', title:'Adhil Hotel',price:289, img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxkIYXyQ8YvdloqFq9iZAAcL95GwCk30Kj3g&s'
            },
            {
                id:703, name:'Chicken chilly',title:'Adhil Hotel', price:119, img:'https://palatesdesire.com/wp-content/uploads/2019/10/Chilli_chicken@palates_Desire-e1593266853471-scaled.jpg'
            },
            {
                id:704, name:'Vanjaram Fish fry',title:'Adhil Hotel', price:489, img:'https://www.kannammacooks.com/wp-content/uploads/vanjaram-seer-fish-fry-recipe.jpg'
            },
            
        ]
    },
    {
        id:8,
        title:'The Koils',
        rating:'4.5',
        cuisine:'Grill, Tandoori',
        time:'50-55 mins',
        menu:[
            {
                id:801, name:'Grill (half)',title:'The Koils', price:249, img:'https://cdn.cancercenter.com/-/media/ctca/images/others/blogs/2023/06-june/blog-grilling-l.jpg'
            },
            {
                id:802, name:'Chicken Noodles',title:'The Koils', price:149, img:'https://i.ytimg.com/vi/MhzBUy-JOCE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBHrjt0krn7AlWVFHVR222EZTfRQg'
            },
            {
                id:803, name:'Chicken Tikka', title:'The Koils',price:179, img:'https://glebekitchen.com/wp-content/uploads/2016/12/chickentikkakebab.jpg'
            },
            {
                id:804, name:'Tandoori chicken',title:'The Koils', price:220, img:'https://static01.nyt.com/images/2024/05/16/multimedia/fs-tandoori-chicken-hmjq/fs-tandoori-chicken-hmjq-threeByTwoMediumAt2X.jpg'
            },
            
        ]
    },

  ];


    const restaurant=restaurantData.find((res)=>res.id===Number(id));
    if (!restaurant){
        return(
        <h2 style={{padding:'20px'}}>Restaturant Not Found</h2>
        )
    }

    const handleAdd=(item)=>{
        addToCart(item);
        setPopup(true);
        setTimeout(()=>setPopup(false),3000);
    };

    


    return(
        
   <>
   <div>
          <Navbar/>
                
               <div style={{padding:'20px'}}>

                <h2 style={{marginTop:'280px,', marginLeft:'300px'}}>{restaurant.title}</h2>
                <p style={{fontSize:'18px', color:'gray',marginLeft:'300px', marginTop:'30px'}}>⭐{restaurant.rating} | {restaurant.cuisine} | {restaurant.time}</p>
                <h3 style={{marginTop:'80px', marginLeft:'600px'}}>Menu</h3>
                {restaurant.menu.map((item)=>(
              <div key={item.id} style={{display:'flex', justifyContent:"space-around", alignItems:'center', borderBottom:'1px soild #eee', padding:'10px 0'}}>
                       
             <div>

            <h4 style={{marginTop:'60px', marginLeft:'300px', color:'Charcol'}}>{item.name}</h4>     
            <p  style={{fontSize:'20px', marginLeft:'300px'}}>₹{item.price}</p>
              </div>
             <img src={item.img} alt={item.name} style={{width:'80px', height:"80px", objectFit:'cover', borderRadius:'8px', marginTop:'30px'}}/>
              <button onClick={()=>handleAdd(item)} style={{ padding:"6px 12px ",background:"#ff6ff00",  border:"none", borderRadius:'5px',  cursor:'pointer', color:'green', marginRight:'180px'}}>ADD</button> 
                       
                       
                       </div>
                ))}


                {popup && (
                    <div className="Fixed  rounded-xl text-center" style={{display:'flex', alignItems:'center', }}>

                        <p className="text-lg font-semibold " style={{padding:'10px', width:'50%',marginLeft:'250px', alignItems:'center',marginBottom:'100PX', backgroundColor:'green', color:'white'}}>Item Added Your cart</p>

                        <button  className=" mb-6 px-3 py-2 rounded" onClick={()=>navigate('/cartpage')} style={{backgroundColor:'green', color:'white', marginBottom:'100px' }}>ViewCart</button>

                    </div>
                )}


</div>
</div>


</>




)


}

