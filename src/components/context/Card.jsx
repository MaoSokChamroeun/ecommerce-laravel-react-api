// import { createContext, useEffect, useState } from "react";
// import { apiUrl, userToken } from "../common/http";

// export const CartContext = createContext();

// export const CartProvider = ({children}) => {
//     const [cartData , setCartData] = useState(JSON.parse(localStorage.getItem('cart')) || []);
//     const [shippingCost , setShippingCost] = useState(0);

//     const addToCart = (product , size = null) => {
//         let updateCart = [...cartData];


//         //if data cart is empty
//        if(cartData.length == 0){
//             updateCart.push({
//                 id : `${product.id}-${Math.floor(Math.random() * 1000000)}`,
//                 product_id : product.id,
//                 size : size,
//                 title : product.title,
//                 price : product.price,
//                 qty : 1,
//                 image_url : product.image_url
//             })
//         }
//         else{
//             //if size is not empty

//             if(size != null){
//                 const isProductExist = updateCart.find(item =>
//                   item.product_id == product.id && item.size == size
//                 )

//                 //if product size combination exist then increse qty
//                 if(isProductExist){
//                     updateCart = updateCart.map( item => 
//                         (item.product_id == product.id && item.size == size) ?
//                         {...item, qty: item.qty + 1} : 
//                         item
//                     )
//                 } 
//                 else{
//                     //if product and size combination not exit then add new item
//                      updateCart.push({
//                         id : `${product.id}-${Math.floor(Math.random() * 1000000)}`,
//                         product_id : product.id,
//                         size : size,
//                         title : product.title,
//                         price : product.price,
//                         qty : 1,
//                         image_url : product.image_url
//                     })
//                 }
//             }else{
//                 //when size is null
//                 const isProductExist = updateCart.find(item => item.product_id == product.id)
//                 if(isProductExist){
//                     updateCart = updateCart.map( item => 
//                         (item.product_id == product.id) ?
//                         {...item, qty: item.qty + 1} : 
//                         item
//                     )
//                 } 
//                 else{
//                     //if product and size combination not exit then add new item
//                      updateCart.push({
//                         id : `${product.id}-${Math.floor(Math.random() * 1000000)}`,
//                         product_id : product.id,
//                         size : size,
//                         title : product.title,
//                         price : product.price,
//                         qty : 1,
//                         image_url : product.image_url
//                     })
//                 }
//             }
//         }

        
//         setCartData(updateCart)
//             localStorage.setItem('cart' , JSON.stringify(updateCart));
//         }

//             const shipping = () => {
//                 let shippingAmount = 0;
//                 cartData.map(item => {
//                     shippingAmount += item.qty * shippingCost; 
//                 })
//                 return shippingAmount;
//             };

//             const subTotal = () => {
//                 return cartData.reduce((total, item) => 
//                     total + (Number(item.qty) || 0) * (Number(item.price) || 0)
//                 , 0);
//             }

//             const gradTotal = () => {
//                 return subTotal() + shipping();
//             }

//             const updateCartItem = (itemId, newQty) => {
//                     let updateCart = [...cartData]; // ចម្លង state ចាស់
//                     updateCart = updateCart.map(item =>
//                         (item.id === itemId) ? { ...item, qty: newQty } : item
//                     );

//                     // បន្ទាប់ពីកែរួច ត្រូវបញ្ចូល state ថ្មី
//                     setCartData(updateCart);
//                     localStorage.setItem('cart' , JSON.stringify(updateCart));
//                 };

//             const deleteCartItem = (itemId) =>{
//                 const newCartData = cartData.filter(item => item.id != itemId)
//                 setCartData(newCartData);
//                 localStorage.setItem('cart' , JSON.stringify(newCartData));
//             }

//             const getCountQty = () =>{
//                 let qty = 0;
//                 cartData.map(item => {
//                     qty+= parseInt(item.qty)
//                 });
//                 return qty
//             }

//             useEffect(() =>{
//                    fetch(`${apiUrl}/get-shipping-front`,{
//                     method : 'GET',
//                     headers : {
//                         'Content-Type': 'application/json',
//                         'Accept' : 'application/json',
//                         'Authorization' : `Bearer ${userToken()}`
//                     }
//                 })
//                 .then(res => res.json())
//                 .then(result =>{
//                     if(result.data == 200){
//                         setShippingCost(result.data.shipping_charges);
//                     }
//                     else{
//                         console.log("Error")
//                     }                
//                 })
//             })



//     return (
//         <CartContext.Provider value={{addToCart , cartData , shipping , gradTotal , subTotal , updateCartItem , deleteCartItem , getCountQty}}>
//             {children}
//         </CartContext.Provider>
//     )
// }









import { createContext, useEffect, useState } from "react";
import { apiUrl, userToken } from "../common/http";

export const CartContext = createContext();

export const CartProvider = ({children}) => {
    const [cartData , setCartData] = useState(JSON.parse(localStorage.getItem('cart')) || []);
    const [shippingCost , setShippingCost] = useState(0);

    const addToCart = (product , size = null) => {
        let updateCart = [...cartData];

        if(cartData.length === 0){
            updateCart.push({
                id : `${product.id}-${Math.floor(Math.random() * 1000000)}`,
                product_id : product.id,
                size : size,
                title : product.title,
                price : product.price,
                qty : 1,
                image_url : product.image_url
            })
        } else {
            if(size != null){
                const isProductExist = updateCart.find(item =>
                  item.product_id === product.id && item.size === size
                )
                if(isProductExist){
                    updateCart = updateCart.map(item => 
                        (item.product_id === product.id && item.size === size) 
                        ? {...item, qty: item.qty + 1} 
                        : item
                    )
                } else {
                    updateCart.push({
                        id : `${product.id}-${Math.floor(Math.random() * 1000000)}`,
                        product_id : product.id,
                        size : size,
                        title : product.title,
                        price : product.price,
                        qty : 1,
                        image_url : product.image_url
                    })
                }
            } else {
                const isProductExist = updateCart.find(item => item.product_id === product.id)
                if(isProductExist){
                    updateCart = updateCart.map(item => 
                        (item.product_id === product.id) 
                        ? {...item, qty: item.qty + 1} 
                        : item
                    )
                } else {
                    updateCart.push({
                        id : `${product.id}-${Math.floor(Math.random() * 1000000)}`,
                        product_id : product.id,
                        size : size,
                        title : product.title,
                        price : product.price,
                        qty : 1,
                        image_url : product.image_url
                    })
                }
            }
        }
        
        setCartData(updateCart)
        localStorage.setItem('cart' , JSON.stringify(updateCart));
    }

    const shipping = () => {
        // if shipping cost is fixed per order
        return shippingCost;

        // if per item shipping:
        // return cartData.reduce((total, item) => total + item.qty * shippingCost, 0);
    };

    const subTotal = () => {
        return cartData.reduce((total, item) => 
            total + (Number(item.qty) || 0) * (Number(item.price) || 0)
        , 0);
    }

    const gradTotal = () => {
        return subTotal() + shipping();
    }

    const updateCartItem = (itemId, newQty) => {
        let updateCart = cartData.map(item =>
            (item.id === itemId) ? { ...item, qty: newQty } : item
        );
        setCartData(updateCart);
        localStorage.setItem('cart' , JSON.stringify(updateCart));
    };

    const deleteCartItem = (itemId) =>{
        const newCartData = cartData.filter(item => item.id !== itemId)
        setCartData(newCartData);
        localStorage.setItem('cart' , JSON.stringify(newCartData));
    }

    const getCountQty = () =>{
        return cartData.reduce((qty, item) => qty + parseInt(item.qty), 0);
    }

    useEffect(() =>{
        fetch(`${apiUrl}/get-shipping-front`,{
            method : 'GET',
            headers : {
                'Content-Type': 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${userToken()}`
            }
        })
        .then(res => res.json())
        .then(result =>{
            if(result.status === 200 && result.data){
                setShippingCost(Number(result.data.shipping_charges));
            }
        })
    }, [])
    return (
        <CartContext.Provider value={{
            addToCart, cartData, shipping, gradTotal, subTotal, 
            updateCartItem, deleteCartItem, getCountQty
        }}>
            {children}
        </CartContext.Provider>
    )
}
