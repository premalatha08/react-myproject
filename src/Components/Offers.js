import React, { useEffect, useRef } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

import { Badge, CardText, Carousel } from 'react-bootstrap';
import Card from "react-bootstrap/Card"

import { useNavigate } from "react-router-dom";
import { Button } from "bootstrap/dist/js/bootstrap.bundle.min";
import { useState } from "react";
import Carouse from "react-bootstrap/Carousel";
import Navbar from "./Navbar";




export default function Offers() {
     const navigate=useNavigate()

     const [showSort, setShowSort]=useState(false);
      const [selectedSort, setSelectedSort]= useState("");
      const [visibleCards, setVisibleCards]=useState("all");
      const [pureVeg,setPureVeg]=useState(false);
           const handleApply=()=>{
            setVisibleCards(selectedSort);
            setShowSort(false)
           }
           const handleImageClick=()=>{
            navigate('/')
           }
           const handleCardClick=(id)=>{
            navigate(`/card/${id}`)
           }

    //   const initial Restaurants=[
    //     {
    //         id:1,
    //         title:'Tempt Asian',
    //         rating: 4.0,
    //         cuisine:"Chinese, North Indian",
    //         price:'₹1200 for two',
    //         location:'Hotel Elanza, Coimbatore',
    //         distance:'4',
    //         tableBooking:true,
    //         offers:[
    //             "Flat 20% off on pre-booking",
    //             "Upto 10% off with Bank offers",
    //         ],
    //         images:[

    //             'https://b.zmtcdn.com/data/pictures/chains/4/208504/c454ef92e055fff01dc3c4cb0cdf3fcf_o2_featured_v2.jpg',
    //              'https://b.zmtcdn.com/data/pictures/chains/0/208950/df722cc6d38f9b03c591f7feabcb8555_featured_v2.jpg',
    //              'https://media1.thrillophilia.com/filestore/1lrwoso93amihjmuteudwjo1kj3v_Restaurants_10a91d5e88.jpg',
    //         ],

    //     },
    //      {
    //         id:2,
    //         title:'Treat',
    //         rating: 3.9,
    //         cuisine:"North&Sounth Indian",
    //         price:'1600 for two',
    //         location:'Ram Nagar, Coimbatore',
    //         distance:'2.4km',
    //         tableBooking:true,
    //         offers:[
    //             "Flat 20% off on pre-booking",
    //             "Upto 10% off with Bank offers",
    //         ],
    //         images:[
    //             'https://media.istockphoto.com/id/186087388/photo/thali-with-rice-and-vegetables-on-green-painted-wooden-table.jpg?s=612x612&w=0&k=20&c=XSo8ePZ8Iy3Y1JGPK68uEmMeTx9S6tkTFaqTbsBc-no=',

    //              'https://media.easemytrip.com/media/Blog/India/636977607425696252/636977607425696252QYiiUU.jpg',
    //              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYlm__hb6x92qogT_wY6uHP2uH3b1cStcGtw&s',
    //         ],

    //     },
    //      {
    //         id:3,
    //         title:'A2B',
    //         rating:3.9,
    //         cuisine:"Sounth Indian PureVeg",
    //         price:'1100 for two',
    //         location:'Rs puram, coimabtore',
    //         distance:'2.0km',
    //         tableBooking:true,
    //         offers:[
    //             "Flat 20% off on pre-booking",
    //             "Upto 10% off with Bank offers",
    //         ],
    //         images:[
    //             'https://turuhi.com/resources/wp-content/uploads/2022/07/Vegetarian-Dishes-in-Singapore-Dosa-Turuhi.jpg',
    //             'https://rakskitchen.net/wp-content/uploads/2013/11/10867983783_854a7fec8f_o.jpg',
    //             'https://c.ndtvimg.com/2022-03/jcliv9dg_shahi-paneer_625x300_15_March_22.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=886'


    //         ],

    //     },
    //      {
    //         id:4,
    //         title:'Aroma',
    //         rating: 4.1,
    //         cuisine:"Chinese Indian",
    //         price:'1400 for two',
    //         location:'Ram nagar',
    //         distance:'1.0km',
    //         tableBooking:true,
    //         offers:[
    //             "Flat 20% off on pre-booking",
    //             "Upto 10% off with Bank offers",
    //         ],
    //         images:[
    //             'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-lZIWonq0bbcJYXSolZs6Lz_muY2Kl1Ad9g&s',
    //             'https://akm-img-a-in.tosshub.com/indiatoday/images/story/202407/during-summers--stick-to-home-cooked-light-meals-for-dinner-020503891-16x9_0.jpg?VersionId=HbW15giZuiybWO3UxWBjtOz0fthYEhjb&size=690:388',
    //             'https://preview.redd.it/w17x561726h71.jpg?width=1080&crop=smart&auto=webp&s=aea256cbb81ed8576c88ca905ff390f7516a11b2'

    //         ],

    //     },
    //      {
    //         id:5,
    //         title:'Aachis',
    //         rating:4.1 ,
    //         cuisine:"Chinese, Sounth indian",
    //         price:'1800 for two',
    //         location:'Ram nagar',
    //         distance:'1.2km',
    //         tableBooking:true,
    //         offers:[
    //             "Flat 20% off on pre-booking",
    //             "Upto 10% off with Bank offers",
    //         ],
    //         images:[
    //             'https://b.zmtcdn.com/data/pictures/chains/8/6508318/b1950c18903605c4730b28017d014df0.jpg',
    //             'https://img.traveltriangle.com/blog/wp-content/uploads/2021/12/Best-Non-Veg-Restaurants-in-Mumbai.jpg',
    //             'https://content.jdmagicbox.com/comp/def_content/non-veg-thali-delivery-restaurants/5eefeba336a281d351f2ab8130ea6022-non-veg-thali-delivery-restaurants-1-s29xe.jpg'

    //         ],

    //     },
    //      {
    //         id:6,
    //         title:'Siva Hotel',
    //         rating: 4.2,
    //         cuisine:"South North Indian",
    //         price:'1300 for two',
    //         location:'Ram nagar, comibatore',
    //         distance:'1.2km',
    //         tableBooking:true,
    //         offers:[
    //             "Flat 20% off on pre-booking",
    //             "Upto 10% off with Bank offers",
    //         ],
    //         images:[
    //             'https://c.ndtvimg.com/2021-02/9e8j71q_grilled-fish_625x300_10_February_21.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=886',
    //             'https://i0.wp.com/sumodtomzcuisines.com/wp-content/uploads/2017/06/7.jpg?fit=640%2C360&ssl=1',
    //             'https://i0.wp.com/kalimirchbysmita.com/wp-content/uploads/2015/06/Mutton-Curry-01.jpg',

    //         ],

    //     },
    //      {
    //         id:7,
    //         title:'Burger King',
    //         rating: 4.1,
    //         cuisine:"Pizza, Burger",
    //         price:'1200 for two',
    //         location:'100 Feet road, coimbatore',
    //         distance:'2km',
    //         tableBooking:true,
    //         offers:[
    //             "Flat 20% off on pre-booking",
    //             "Upto 10% off with Bank offers",
    //         ],
    //         images:[
    //             'https://t4.ftcdn.net/jpg/03/14/36/33/360_F_314363347_jiMEfkFWHqJ9J5r3IjihtTlvyf7ECYpl.jpg',
    //             'https://t4.ftcdn.net/jpg/03/14/36/33/360_F_314363347_jiMEfkFWHqJ9J5r3IjihtTlvyf7ECYpl.jpg' ,
    //            ' https://content.presspage.com/uploads/1873/dfbbff95-504a-43ff-bbea-355a47ae19ff/1920_junkfood.jpg?10000',


    //         ],

    //     },
    //      {
    //         id:8,
    //         title:'KFC',
    //         rating: 4.0,
    //         cuisine:"KFC Fired Chicken",
    //         price:'1200 for two',
    //         location:'100 Feet Road , Coimbatore ',
    //         distance:'2.0km',
    //         tableBooking:true,
    //         offers:[
    //             "Flat 20% off on pre-booking",
    //             "Upto 10% off with Bank offers",
    //         ],
    //         images:[
    //             'https://content.jdmagicbox.com/v2/comp/bangalore/n1/080pxx80.xx80.220208212145.v4n1/catalogue/kfc-jayanagar-bangalore-burger-joints-1t5xht22t3.jpg',
    //              'https://plus.unsplash.com/premium_photo-1683139916670-38113db90cb9?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2ZjfGVufDB8fDB8fHww',
    //              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWfPewwQ4_puBSfWlnDkKXcIpe5AV2ajuQDQ&s',

    //         ],

    //     },
    //      {
    //         id:9,
    //         title:'AXN Biryani',
    //         rating:3.9 ,
    //         cuisine:"Mutton & Chicken biryani",
    //         price:'800 for two',
    //         location:'Rs puram, Coimbatore',
    //         distance:'2.0km',
    //         tableBooking:true,
    //         offers:[
    //             "Flat 20% off on pre-booking",
    //             "Upto 10% off with Bank offers",
    //         ],
    //         images:[

    //             'https://b.zmtcdn.com/data/pictures/chains/2/3002282/37caab7c3de85457370d68434d39bc83.jpg',
    //             'https://mariasmenu.com/wp-content/uploads/Thalapakkatti-Mutton-Biriyani.png',
    //             'https://dt4l9bx31tioh.cloudfront.net/eazymedia/eazytrendz/4862/trend20250528110837.jpg?width=750&height=436&mode=crop',

    //         ]

    //     },
    //   ]
    

    

  return (
    <>
       <Navbar></Navbar>

    <div className='card border-0 rounded over-flow-hidden  position-relative' style={{marginTop:'50px'}}>
        <img src='https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/DO_collectionBanner.png' alt='image' style={{height:'400px', objectFit:'cover', borderRadius:'30px', width:'1090px', marginLeft:'140px'  }} className='card-img img-fluid'/>
        <div className='card-img-overlay d-flex flex-column justify-content-end bottom-5' style={{  marginLeft:'200px',color:'white', borderRadius:'20px', padding:'20-px', }}>
         <h2 className='card-tile mb-1 fw-bold fs-1'>Restaurants with Great Offers</h2>
         <p className='fs-6'>Near me</p>
          </div>
    </div>

    <div className='container my-3'>
        <h5 className='mb-0 fw-bold text-dark ' style={{marginLeft:'20px', marginBottom:'30px'}}>Dineout</h5>
    </div>
    <div className='d-flex flex-wrap align-items-center gap-4'>
        <button style={{borderRadius:'10px', backgroundColor:'lightgray', marginLeft:'180px'}}>filters ☰</button>
        <div className="d-flex align-items-center gap-4">
        <button style={{borderRadius:'10px', backgroundColor:'lightgray', }} onClick={()=> setShowSort(true)}>Sort by▼</button>
        
       {showSort && (
              <div style={{position:'absolute', background:'white', boxShadow:'0px 2px 5px rgba(0,0,0,0.2)', padding:'10px', borderRadius:'8px', zIndex:'1000'}}>
                
                  <h4>Sort By</h4>
                  <label>
                    <input type="radio" name="sort" value="low" onChange={(e) => setSelectedSort(e.target.value)}/>
                    Cost for two:Low to High
                  </label>
                  <br/>
                   <label>
                    <input type="radio" name="high" value="high" onChange={(e) => setSelectedSort(e.target.value)}/>
                    Cost for two:High to low
                  </label>
                  <br/>
                  <button onClick={handleApply} style={{marginTop:'10px'}}>Apply</button>
              </div>
       )}


      </div>
        <button style={{borderRadius:'10px', backgroundColor:'lightgray', }}>book a table</button>
        <button style={{borderRadius:'10px', backgroundColor:'lightgray', }}>within5km</button>
        <button style={{borderRadius:'10px', backgroundColor:'lightgray', }}>Rating 4+</button>
        
        <button style={{borderRadius:'10px', backgroundColor:'lightgray', }} onClick={()=>setPureVeg(!pureVeg)}>{pureVeg? "ShowAll":"PureVeg"}Pure veg</button>
        <hr/>
    </div>

    

       <div className="container-fluid">
        <div className="row">
            {(visibleCards === "all" || visibleCards==="low") && (
            <div className="col-lg-4" >
                <div className="card shawdow-sm mt-5  over-flow-hidden " onClick={()=>handleCardClick(1)}  style={{marginLeft:'120px', cursor:'pointer', borderRadius:'20px'}}>
                    <Carousel interval={3000} controls={false} indicators={false} fade>
                        <Carousel.Item>
                            <div className="position-relative" >
                            <img src='https://b.zmtcdn.com/data/pictures/chains/4/208504/c454ef92e055fff01dc3c4cb0cdf3fcf_o2_featured_v2.jpg' style={{objectFit:'cover',height:'200px'}} className=' d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Tempt Asian</h5>
                                <span className="px-5" style={{marginLeft:'50px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://b.zmtcdn.com/data/pictures/chains/0/208950/df722cc6d38f9b03c591f7feabcb8555_featured_v2.jpg' style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Tempt Asian</h5>
                                <span className="px-5" style={{marginLeft:'50px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://media1.thrillophilia.com/filestore/1lrwoso93amihjmuteudwjo1kj3v_Restaurants_10a91d5e88.jpg'style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Tempt Asian</h5>
                                <span className="px-5" style={{marginLeft:'50px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                    </Carousel>
                    <Card.Body className="pt-0 mt-1">
                        
                        <div className="text-muted d-flex ">
                            <p>Chinese. North Indian</p>
                            <p className="px-2">1200 for two  </p>
 
                        </div>
                        <div className="text-muted d-flex mt-0 pt-0 p-0 mb-1">
                            <p>Hotel Elanza,Coimbatore</p>
                            <p className="px-4">0.8km</p>
                        </div>
                    
                
                        <Card.Text className="text-muted " style={{fontSize:'10px'}}>
                            <button className="" style={{borderRadius:'10px' , backgroundColor:'skyblue', }}>☑️Table booking</button>

                        </Card.Text>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                Flat 20% off on Pre-booking
                            </Badge>
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                +2 more
                            </Badge>
                        </div>
                        <div className="align-items-center">
                            <Badge  style={{fontSize:'0.85rem', backgroundColor:'light sea green', color:'white'}}>
                                Upto 10% off with Bank offers
                            </Badge>
                        </div>



                    </Card.Body>
                
                    
                </div>
            </div>
            )}    
            
                 {(!pureVeg || pureVeg && "veg" === "veg")&& (
                  <div className="col-lg-4" >
                <div className="card shawdow-sm mt-5  over-flow-hidden " onClick={()=>handleCardClick(2)}   style={{marginLeft:'120px', cursor:'pointer', borderRadius:'20px'}}>
                    <Carousel interval={3000} controls={false} indicators={false} fade>
                        <Carousel.Item data-type="veg">
                            <div className="position-relative">
                            <img src='https://media.istockphoto.com/id/186087388/photo/thali-with-rice-and-vegetables-on-green-painted-wooden-table.jpg?s=612x612&w=0&k=20&c=XSo8ePZ8Iy3Y1JGPK68uEmMeTx9S6tkTFaqTbsBc-no=' style={{objectFit:'cover',height:'200px'}} className=' d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Treat </h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐3.9</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://media.easemytrip.com/media/Blog/India/636977607425696252/636977607425696252QYiiUU.jpg' style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Treat</h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐3.9</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYlm__hb6x92qogT_wY6uHP2uH3b1cStcGtw&s'style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Treat</h5>
                                <span className="px-5" style={{alignItems:'flex-end', marginLeft:'130px'}}>⭐3.9</span>
                                </div>
                             </div>
                        </Carousel.Item>
                    </Carousel>
                    <Card.Body className="pt-0 mt-1">
                        
                        <div className="text-muted d-flex ">
                            <p> North & Sounth Indian</p>
                            <p className="px-2">1600 for two  </p>
 
                        </div>
                        <div className="text-muted d-flex mt-0 pt-0 p-0 mb-1">
                            <p>Ram nagar,Coimbatore</p>
                            <p className="px-4">2.4km</p>
                        </div>
                    
                
                        <Card.Text className="text-muted " style={{fontSize:'10px'}}>
                            <button className="" style={{borderRadius:'10px' , backgroundColor:'skyblue', }}>☑️Table booking</button>

                        </Card.Text>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                Flat 20% off on Pre-booking
                            </Badge>
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                +2 more
                            </Badge>
                        </div>
                        <div className="align-items-center">
                            <Badge  style={{fontSize:'0.85rem', backgroundColor:'light sea green', color:'white'}}>
                                Upto 10% off with Bank offers
                            </Badge>
                        </div>



                    </Card.Body>
                    
                </div>
            </div>
                 )}
                 
                
                   {(!pureVeg || pureVeg && "veg" === "veg")&& (
            <div className="col-lg-4" id="card3">
                <div className="card shawdow-sm mt-5  over-flow-hidden " onClick={()=>handleCardClick(3)}  style={{marginLeft:'60px',width:'300px',  cursor:'pointer', borderRadius:'20px',}}>
                    <Carousel interval={3000} controls={false} indicators={false} fade>
                        <Carousel.Item data-type="veg">
                            <div className="position-relative">
                            <img src='https://turuhi.com/resources/wp-content/uploads/2022/07/Vegetarian-Dishes-in-Singapore-Dosa-Turuhi.jpg' style={{objectFit:'cover',height:'200px'}} className=' d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >A2B </h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐3.9</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://rakskitchen.net/wp-content/uploads/2013/11/10867983783_854a7fec8f_o.jpg' style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >A2B</h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐3.9</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://c.ndtvimg.com/2022-03/jcliv9dg_shahi-paneer_625x300_15_March_22.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=886'style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >A2B</h5>
                                <span className="px-5" style={{alignItems:'flex-end', marginLeft:'130px'}}>⭐3.9</span>
                                </div>
                             </div>
                        </Carousel.Item>
                    </Carousel>
                    <Card.Body className="pt-0 mt-1">
                        
                        <div className="text-muted d-flex ">
                            <p> North&Sounth Indian</p>
                            <p className="px-2">2000 for two  </p>
 
                        </div>
                        <div className="text-muted d-flex mt-0 pt-0 p-0 mb-1">
                            <p>Ram nagar,Coimbatore</p>
                            <p className="px-4">3.0km</p>
                        </div>
                    
                
                        <Card.Text className="text-muted " style={{fontSize:'10px'}}>
                            <button className="" style={{borderRadius:'10px' , backgroundColor:'skyblue', }}>☑️Table booking</button>

                        </Card.Text>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                Flat 20% off on Pre-booking
                            </Badge>
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                +2 more
                            </Badge>
                        </div>
                        <div className="align-items-center">
                            <Badge  style={{fontSize:'0.85rem', backgroundColor:'light sea green', color:'white'}}>
                                Upto 10% off with Bank offers
                            </Badge>
                        </div>



                    </Card.Body>
                    
                </div>
            </div>
                   )}

        </div>
      </div>    
            <div className="container-fluid">
                <div className="row">
                    {(!pureVeg || pureVeg && "veg" === "veg")&& (
                    <div className="col-lg-4">
                <div className="card shawdow-sm mt-5  over-flow-hidden " onClick={()=>handleCardClick(4)} style={{marginLeft:'120px',width:'300px',  cursor:'pointer', borderRadius:'20px',}}>
                    <Carousel interval={3000} controls={false} indicators={false} fade>
                        <Carousel.Item data-type='veg'>
                            <div className="position-relative">
                            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-lZIWonq0bbcJYXSolZs6Lz_muY2Kl1Ad9g&s' style={{objectFit:'cover',height:'200px'}} className=' d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Aroma </h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐3.9</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://akm-img-a-in.tosshub.com/indiatoday/images/story/202407/during-summers--stick-to-home-cooked-light-meals-for-dinner-020503891-16x9_0.jpg?VersionId=HbW15giZuiybWO3UxWBjtOz0fthYEhjb&size=690:388' style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Aroma</h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐3.9</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">

                            <img src='https://preview.redd.it/w17x561726h71.jpg?width=1080&crop=smart&auto=webp&s=aea256cbb81ed8576c88ca905ff390f7516a11b2'style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Aroma</h5>
                                <span className="px-5" style={{alignItems:'flex-end', marginLeft:'130px'}}>⭐3.9</span>
                                </div>
                             </div>
                        </Carousel.Item>
                    </Carousel>
                    <Card.Body className="pt-0 mt-1">
                        
                        <div className="text-muted d-flex ">
                            <p> North&Sounth Indian</p>
                            <p className="px-2">1700 for two  </p>
 
                        </div>
                        <div className="text-muted d-flex mt-0 pt-0 p-0 mb-1">
                            <p>Ram nagar,Coimbatore</p>
                            <p className="px-4">6.8km</p>
                        </div>
                    
                
                        <Card.Text className="text-muted " style={{fontSize:'10px'}}>
                            <button className="" style={{borderRadius:'10px' , backgroundColor:'skyblue', }}>☑️Table booking</button>

                        </Card.Text>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                Flat 20% off on Pre-booking
                            </Badge>
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                +2 more
                            </Badge>
                        </div>
                        <div className="align-items-center">
                            <Badge  style={{fontSize:'0.85rem', backgroundColor:'light sea green', color:'white'}}>
                                Upto 10% off with Bank offers
                            </Badge>
                        </div>



                    </Card.Body>
                    
                </div>
            </div>
                    )}
                   {(visibleCards === "all" || visibleCards==="low") && (
                     <div className="col-lg-4">
                <div className="card shawdow-sm mt-5  over-flow-hidden " onClick={()=>handleCardClick(5)} style={{marginLeft:'120px',width:'300px',  cursor:'pointer', borderRadius:'20px',}}>
                    <Carousel interval={3000} controls={false} indicators={false} fade>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://b.zmtcdn.com/data/pictures/chains/8/6508318/b1950c18903605c4730b28017d014df0.jpg' style={{objectFit:'cover',height:'200px'}} className=' d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Aachis </h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐4.1</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://img.traveltriangle.com/blog/wp-content/uploads/2021/12/Best-Non-Veg-Restaurants-in-Mumbai.jpg' style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Aachis</h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐4.1</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://content.jdmagicbox.com/comp/def_content/non-veg-thali-delivery-restaurants/5eefeba336a281d351f2ab8130ea6022-non-veg-thali-delivery-restaurants-1-s29xe.jpg'style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Aachis</h5>
                                <span className="px-5" style={{alignItems:'flex-end', marginLeft:'130px'}}>⭐4.1</span>
                                </div>
                             </div>
                        </Carousel.Item>
                    </Carousel>
                    <Card.Body className="pt-0 mt-1">
                        
                        <div className="text-muted d-flex ">
                            <p> Chinese.Sounth Indian</p>
                            <p className="px-2">1800 for two  </p>
 
                        </div>
                        <div className="text-muted d-flex mt-0 pt-0 p-0 mb-1">
                            <p>Ram nagar,Coimbatore</p>
                            <p className="px-4">1.8km</p>
                        </div>
                    
                
                        <Card.Text className="text-muted " style={{fontSize:'10px'}}>
                            <button className="" style={{borderRadius:'10px' , backgroundColor:'skyblue', }}>☑️Table booking</button>

                        </Card.Text>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                Flat 20% off on Pre-booking
                            </Badge>
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                +2 more
                            </Badge>
                        </div>
                        <div className="align-items-center">
                            <Badge  style={{fontSize:'0.85rem', backgroundColor:'light sea green', color:'white'}}>
                                Upto 10% off with Bank offers
                            </Badge>
                        </div>



                    </Card.Body>
                    
                </div>
            </div>
                   )}
                        {(visibleCards === "all" || visibleCards==="high") && (
                       <div className="col-lg-4">
                <div className="card shawdow-sm mt-5  over-flow-hidden "onClick={()=>handleCardClick(6)} style={{marginLeft:'60px',width:'300px',  cursor:'pointer', borderRadius:'20px',}}>
                    <Carousel interval={3000} controls={false} indicators={false} fade>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://c.ndtvimg.com/2021-02/9e8j71q_grilled-fish_625x300_10_February_21.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=886' style={{objectFit:'cover',height:'200px'}} className=' d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Siva Hotel </h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐4.1</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://i0.wp.com/sumodtomzcuisines.com/wp-content/uploads/2017/06/7.jpg?fit=640%2C360&ssl=1' style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Siva Hotel</h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐4.1</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://i0.wp.com/kalimirchbysmita.com/wp-content/uploads/2015/06/Mutton-Curry-01.jpg'style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Siva Hotel</h5>
                                <span className="px-5" style={{alignItems:'flex-end', marginLeft:'130px'}}>⭐4.1</span>
                                </div>
                             </div>
                        </Carousel.Item>
                    </Carousel>
                    <Card.Body className="pt-0 mt-1">
                        
                        <div className="text-muted d-flex ">
                            <p> Chinese.Sounth Indian</p>
                            <p className="px-2">2000 for two  </p>
 
                        </div>
                        <div className="text-muted d-flex mt-0 pt-0 p-0 mb-1">
                            <p>Ram nagar,Coimbatore</p>
                            <p className="px-4">1.6km</p>
                        </div>
                    
                
                        <Card.Text className="text-muted " style={{fontSize:'10px'}}>
                            <button className="" style={{borderRadius:'10px' , backgroundColor:'skyblue', }}>☑️Table booking</button>

                        </Card.Text>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                Flat 20% off on Pre-booking
                            </Badge>
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                +2 more
                            </Badge>
                        </div>
                        <div className="align-items-center">
                            <Badge  style={{fontSize:'0.85rem', backgroundColor:'light sea green', color:'white'}}>
                                Upto 10% off with Bank offers
                            </Badge>
                        </div>



                    </Card.Body>
                    
                </div>
            </div>
                        )}
            
        </div>
      </div>    

                      <div className="container-fluid">
                <div className="row">

                    <div className="col-lg-4">
                <div className="card shawdow-sm mt-5  over-flow-hidden " onClick={()=>handleCardClick(7)} style={{marginLeft:'120px',width:'300px',  cursor:'pointer', borderRadius:'20px',}}>
                    <Carousel interval={3000} controls={false} indicators={false} fade>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVpr1u-h-t4yITVmz74wKsgunmYS6Qj-4vuA&s' style={{objectFit:'cover',height:'200px'}} className=' d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Burger King </h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://t4.ftcdn.net/jpg/03/14/36/33/360_F_314363347_jiMEfkFWHqJ9J5r3IjihtTlvyf7ECYpl.jpg' style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Burger King</h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://content.presspage.com/uploads/1873/dfbbff95-504a-43ff-bbea-355a47ae19ff/1920_junkfood.jpg?10000'style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >Burger King</h5>
                                <span className="px-5" style={{alignItems:'flex-end', marginLeft:'130px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                    </Carousel>
                    <Card.Body className="pt-0 mt-1">
                        
                        <div className="text-muted d-flex ">
                            <p> Pizza,Burger</p>
                            <p className="px-2">1600 for two  </p>
 
                        </div>
                        <div className="text-muted d-flex mt-0 pt-0 p-0 mb-1">
                            <p>Ram nagar,Coimbatore</p>
                            <p className="px-4">2.0km</p>
                        </div>
                    
                
                        <Card.Text className="text-muted " style={{fontSize:'10px'}}>
                            <button className="" style={{borderRadius:'10px' , backgroundColor:'skyblue', }}>☑️Table booking</button>

                        </Card.Text>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                Flat 20% off on Pre-booking
                            </Badge>
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                +2 more
                            </Badge>
                        </div>
                        <div className="align-items-center">
                            <Badge  style={{fontSize:'0.85rem', backgroundColor:'light sea green', color:'white'}}>
                                Upto 10% off with Bank offers
                            </Badge>
                        </div>



                    </Card.Body>
                    
                </div>
            </div>


            <div className="col-lg-4">
                <div className="card shawdow-sm mt-5  over-flow-hidden " onClick={()=>handleCardClick(8)}  style={{marginLeft:'120px',width:'300px',  cursor:'pointer', borderRadius:'20px',}}>
                    <Carousel interval={3000} controls={false} indicators={false} fade>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://content.jdmagicbox.com/v2/comp/bangalore/n1/080pxx80.xx80.220208212145.v4n1/catalogue/kfc-jayanagar-bangalore-burger-joints-1t5xht22t3.jpg' style={{objectFit:'cover',height:'200px'}} className=' d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >KFC</h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://plus.unsplash.com/premium_photo-1683139916670-38113db90cb9?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2ZjfGVufDB8fDB8fHww' style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >KFC</h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWfPewwQ4_puBSfWlnDkKXcIpe5AV2ajuQDQ&s'style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >KFC</h5>
                                <span className="px-5" style={{alignItems:'flex-end', marginLeft:'130px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                    </Carousel>
                    <Card.Body className="pt-0 mt-1">
                        
                        <div className="text-muted d-flex ">
                            <p> Kfc chicken</p>
                            <p className="px-2">1600 for two  </p>
 
                        </div>
                        <div className="text-muted d-flex mt-0 pt-0 p-0 mb-1">
                            <p>Ram nagar,Coimbatore</p>
                            <p className="px-4">3.6km</p>
                        </div>
                    
                
                        <Card.Text className="text-muted " style={{fontSize:'10px'}}>
                            <button className="" style={{borderRadius:'10px' , backgroundColor:'skyblue', }}>☑️Table booking</button>

                        </Card.Text>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                Flat 20% off on Pre-booking
                            </Badge>
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                +2 more
                            </Badge>
                        </div>
                        <div className="align-items-center">
                            <Badge  style={{fontSize:'0.85rem', backgroundColor:'light sea green', color:'white'}}>
                                Upto 10% off with Bank offers
                            </Badge>
                        </div>



                    </Card.Body>
                    
                </div>
            </div>


            
             <div className="col-lg-4">
                <div className="card shawdow-sm mt-5  over-flow-hidden " onClick={()=>handleCardClick(9)} style={{marginLeft:'60px',width:'300px',  cursor:'pointer', borderRadius:'20px',}}>
                    <Carousel interval={3000} controls={false} indicators={false} fade>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://b.zmtcdn.com/data/pictures/chains/2/3002282/37caab7c3de85457370d68434d39bc83.jpg' style={{objectFit:'cover',height:'200px'}} className=' d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >ANX Biryani</h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://mariasmenu.com/wp-content/uploads/Thalapakkatti-Mutton-Biriyani.png' style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >ANX Biryani</h5>
                                <span className="px-5" style={{marginLeft:'130px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                        <Carousel.Item>
                            <div className="position-relative">
                            <img src='https://dt4l9bx31tioh.cloudfront.net/eazymedia/eazytrendz/4862/trend20250528110837.jpg?width=750&height=436&mode=crop'style={{ objectFit:'cover', height:'200px'}} className='d-block w-100'/>
                             <div className="position-absolute bottom-0 start-0   d-flex justify-content-between text-white">
                                <h5 >AXN Biryani</h5>
                                <span className="px-5" style={{alignItems:'flex-end', marginLeft:'130px'}}>⭐4.0</span>
                                </div>
                             </div>
                        </Carousel.Item>
                    </Carousel>
                    <Card.Body className="pt-0 mt-1">
                        
                        <div className="text-muted d-flex ">
                            <p> Special Mutton Biryani</p>
                            <p className="px-2">1600 for two  </p>
 
                        </div>
                        <div className="text-muted d-flex mt-0 pt-0 p-0 mb-1">
                            <p>Ram nagar,Coimbatore</p>
                            <p className="px-4">2.8km</p>
                        </div>
                    
                
                        <Card.Text className="text-muted " style={{fontSize:'10px'}}>
                            <button className="" style={{borderRadius:'10px' , backgroundColor:'skyblue', }}>☑️Table booking</button>

                        </Card.Text>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                Flat 20% off on Pre-booking
                            </Badge>
                            <Badge bg="success" style={{fontSize:'0.85rem'}}>
                                +2 more
                            </Badge>
                        </div>
                        <div className="align-items-center">
                            <Badge  style={{fontSize:'0.85rem', backgroundColor:'light sea green', color:'white'}}>
                                Upto 10% off with Bank offers
                            </Badge>
                        </div>



                    </Card.Body>
                    
                </div>
            </div>



            </div>
            </div> 




            {/* <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
                {cardsData.map((card)=>(
                    <div key={card.id} className="bg-white shadowlg rounded-lg overflow-hidden cursor-pointer" onClick={()=>navigate(`/carddetails/${card.id}`)}>
                        <div className="relative">
                            <Carousel showThumbs={false} showStatus={false} infiniteLoop autoplay interval={3000} className="h-48">
                                {card.images.map((img,index)=>(
                                    <img key={index} src={img}  alt={`slide-${index}`} className="h-48 object-cover" style={{height:'100px', width:'100px'}}/>
                                ))}
                            </Carousel>
                            <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 px-2 py-1 rounded text-white text-sm">
                             <h3 className="font-semibold">{card.title}</h3>
                             <span className="text-white-400">⭐{card.rating}</span>
                            </div>
                        </div>
                        <div className="p-4">
                            <p className="text-gray-700">{card.cuisine}.{card.price}</p>
                            <p className="text-gray-500">{card.location}</p>
                            <p className="text-gray-500">{card.distance}</p>
                            {card.tableBooking && (
                                <button className="border border-black-500 text-blue-500 px-3 py-1 rounded text-sm mt-2">Table Booking</button>
                            )}
                            <div className="flex flex-wrap gap-2 mt-3">
                                {card.offers.map((offer, idx)=>(
                                    <span key={idx} className={`px-2 py-1 rounded text-xs text-white ${
                                        idx===0 ? "bg-green-500" : idx === 1 ? "bg-blue-500" :"bg-green-700"
                                    }`}>
                                   {offer}
                                    </span>
                                ))}

                            </div>

                        </div>
                    </div>

                ))}
            </div>

 */}












             <div className="button">

                <button className="btn " style={{padding:'70px 70px' , marginLeft:'550px', color:'orange',fontWeight:'bold', fontSize:'14px', border:'5px  black', cursor:'pointer'}}>Show More</button>

             </div>
               

               <div style={{padding:'20px', marginTop:'100px', marginLeft:'100px'}}>
                      <h2 style={{fontWeight:'bold'}}>Get the Best Offer On Food Form Top Resturtants Near You</h2>

                      <p style={{color:'#555', lineHeight:'1.5'}}>
                        Get ready for a delicious adventure packed with unbeatable dining offers at your favorite restaurants. Whether you’re craving a cheesy pizza, a juicy burger, or a delightful bowl of pasta, now is the perfect time to head out and indulge in your favorite meals—while saving big!

All the top-rated restaurants and popular eateries are offering enticing deals that are too good to pass up. From buy-one-get-one-free offers to...
                      </p>
                      <button style={{color:'orange', cursor:'pointer', fontWeight:'bold'}}>See more</button>
               </div>


               {/* < div className="img" style={{position:'relative',}}>
                 <img onClick={home} src="https://btoc-ecom-prod.s3.amazonaws.com/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/Scan-Order-Waiter-Call-Save-Customer-Time-POS-Billing.png" style={{height:'300px', width:'100%', marginTop:'50px', objectFit:'cover',  }} className=' img-fluid'/>
                   <h3 style={{  fontWeight:'bold', color:'orange' , }} className="img-overlay d-flex flex-row ">Shutterstock</h3>
              </div>
             */}


             <div style={{position:'relative', display:'flex', alignItems:'center'}}>
                <img src="https://btoc-ecom-prod.s3.amazonaws.com/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/Scan-Order-Waiter-Call-Save-Customer-Time-POS-Billing.png" style={{height:'300px', width:'100%', marginTop:'50px',cursor:'pointer'}} onClick={handleImageClick}/>
                 <div style={{position:'absolute', right:'50px',  maxWidth:'300px'}}>
                    <h2 style={{margin:0, fontSize:'50px', fontWeight:'bold', color:'#FF5F1F'}}> Get the Shutterstock App Now</h2>
                 </div>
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