import React, { useContext, useEffect } from 'react'
import Layout from './common/Layout'
import { Link, useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Thumbs, FreeMode, Navigation  } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useState } from 'react';

import { Rating } from 'react-simple-star-rating';
import { apiUrl , adminToken } from './common/http';

import DOMPurify from 'dompurify';
import { CartContext } from './context/Card';
import { toast } from 'react-toastify';

const Product = ({html}) => {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [rating, setRating] = useState(4);
    const params = useParams();
    const [products , setProducts] = useState([]);
    const [productSizes , setProductSizes] = useState([]);
    const [productImage , setProductImage] = useState([]);
    const [sanitized, setSanitized] = useState();
    const {addToCart} = useContext(CartContext);
    const [productSize , setProductSize] = useState([]);
    const [sizeSelected , setSizeSelected] = useState(null);


    
const getAllProducts = async () => {
    const token = adminToken();
    if (!token) {
        toast.error("You are not logged in. Please login again.");
        return;
    }

    try {
        const res = await fetch(`${apiUrl}/products/${params.id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        const result = await res.json();

        if (result.status === 200) {
            setProducts(result.data);
            setProductImage(result.data.product_images);
            setProductSizes(result.data.product_sizes);
        } else {
            console.log('Something went wrong:', result.message);
        }
    } catch (err) {
        console.error('Network error:', err);
    }
};


    // const getAllProducts = async ()=>{
    //     await fetch(`${apiUrl}/get-products/${params.id}`,{
    //         method : 'GET',
    //         headers : {
    //             'Content-Type' : 'application/json',
    //             'Accept': 'application/json',
    //             'Authorization': `Bearer ${adminToken}`
    //         }
    //     })
    //     .then(res => res.json())
    //     .then(result => {
    //         if(result.status == 200){
    //             setProducts(result.data);
    //             setProductImage(result.data.product_images);
    //             setProductSizes(result.data.product_sizes)
    //         }
    //         else{
    //             console.log('Somting went wrong');
    //         }
    //     })
    // }

 const handleAddToCart = () => {
    if (productSizes.length > 0) {
        if (!sizeSelected) {
            toast.error('Please select a size');
            return;
        }
        addToCart(products, sizeSelected);
    } else {
        addToCart(products, null);
    }
    toast.success('Product successfully added to cart');
}


    


    useEffect(() =>{
        getAllProducts();   
        setSanitized(DOMPurify.sanitize(html || ''));
    },[html]);

  return (
    <>
    <Layout>
        <div className="container product-detail mb-5">
                 <h1>Product Page</h1>
            <div className="row py-4 ">
                <div className="col-md-12">
                <nav aria-label="breadcrumb ">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active" aria-current="page"><Link to="/shop">Shop</Link></li>
                <li className="breadcrumb-item active" aria-current="page"><Link to="#">Dummy Product Title</Link></li>
              </ol>
            </nav>
                </div>
            </div>

            <div className="row">
                <div className="col-md-5">
                    <div className="row">
                        <div className="col-2">
                            <Swiper
                            style={{
                                    '--swiper-navigation-color': '#000',
                                    '--swiper-pagination-color': '#000',
                                    }}
                                    onSwiper={setThumbsSwiper}
                                    loop={true}
                                    direction={`vertical`}
                                    spaceBetween={10}
                                    slidesPerView={6}
                                    freeMode={true}
                                    watchSlidesProgress={true}
                                    modules={[FreeMode, Navigation, Thumbs]}
                                    className="mySwiper mt-2"
                                >
                                {
                                    productImage && productImage.map(product_image =>{
                                        return(
                                            <SwiperSlide key={`image-${product_image.id}`}>                                
                                            <div className='content'>
                                                <img 
                                                    src={product_image.image_url} 
                                                    alt="" 
                                                    height={100}
                                                    className='w-100' />
                                            </div>                                                                      
                                                </SwiperSlide>
                                        )
                                    })
                                }
                                

                               

                                  
                            </Swiper>
                      
                            
                        </div>
                        
                        <div className="col-10">
                                <Swiper
                                    style={{
                                    '--swiper-navigation-color': '#000',
                                    '--swiper-pagination-color': '#000',
                                    }}
                                    loop={true}
                                    spaceBetween={0}
                                    navigation={true}
                                    thumbs={thumbsSwiper ? { swiper: thumbsSwiper } : undefined}
                                    modules={[FreeMode, Navigation, Thumbs]}
                                    className="mySwiper2"
                                >
                                    
                                    {
                                    productImage && productImage.map(product_image =>{
                                        return(
                                            <SwiperSlide key={`image-${product_image.id}`}>                                
                                            <div className='content'>
                                                <img 
                                                    src={product_image.image_url} 
                                                    alt="" 
                                                   
                                                    className='w-100' />
                                            </div>                                                                      
                                                </SwiperSlide>
                                        )
                                    })
                                }    

                                           
                                </Swiper>
                        </div>
                    </div>
                </div>

                
                    
                        <div className="col-md-7">
                    <h1>
                       {products.title}
                    </h1>

                    <div className='d-flex'>
                        <Rating 
                        size={20}
                        readonly
                        initialValue={rating}
                        
                        />
                        <p className='pt-1 ps-2'>10 Review</p>                       
                    </div>
                    <div className='price'>
                        ${products.price} &nbsp;
                        {products.compare_price && <span className='text-decoration-line-through ps-2'>${products.compare_price}</span>}
                    </div>
                    <div>
                        {products.short_description}
                    </div>

                   <div className='pt-3'>
                    <strong>Select Size</strong> 
                    <div className='sizes pt-3'>                            
                    {
                            productSizes && productSizes.map(product_size => (
                                <button
                                key={`p-size-${product_size.id}`}
                               onClick={() => setSizeSelected(product_size.size.name)}

                                className={`btn btn-size ms-2 ${setSizeSelected == product_size.size.id ? 'active' : '' }`}>
                                {product_size.size.name}
                                </button>   
                            ))
                            }
          
                   </div>

                   <div className="my-4">
                        <button className='text-uppercase btn btn-primary' onClick={() => handleAddToCart()}>Add to Card</button>
                   </div>
                   <hr />
                   <strong>{products.sku}</strong>
                </div>
                 
                
            </div>

            
        </div>

        <div className="container">
            <div className="row">
            <div className="col-md-12">
                <Tabs
                    defaultActiveKey="profile"
                    id="uncontrolled-tab-example"
                    className="mb-3"
                    >
                   <Tab eventKey="home" title="Description">
                            <div 
                                className="product-description" 
                                dangerouslySetInnerHTML={{ 
                                __html: DOMPurify.sanitize(products.description || 'No description available') 
                                }} 
                            />
                            </Tab>
                    <Tab eventKey="profile" title="Review (10)">
                        Review Area
                    </Tab>
                
                    </Tabs>
            </div>
        </div>
        </div>
        </div>
    </Layout>
    </>
  )
}

export default Product
