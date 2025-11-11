// import React, { useContext, useState } from 'react'
// import Layout from './common/Layout'
// import { Link } from 'react-router-dom'
// import ProductImg from '../assets/images/Mens/ten.jpg'
// import { CartContext } from './context/Card'
// import { useForm } from 'react-hook-form'
// import { apiUrl , userToken } from './common/http'
// const Cheakout = () => {
//     const [payMentMethod , setPayMentMethod] = useState('code');
//     const {cartData , subTotal , gradTotal , shipping } = useContext(CartContext);

//     const handlePayments = (e) => {
//         setPayMentMethod(e.target.value);
//     }
//     const {
//             register,
//             handleSubmit,
//             setError,
//             formState: { errors },
//           } = useForm();

//     const procesCheakOut = (data) => {
//         saveOrder(data , 'not paid')
//     }

//     const saveOrder = (formData , paymentMethod) => {
//         const newFormData = { ...formData, 
//             cart : cartData ,
//             subtotal : subTotal(),
//             grand_total : gradTotal(),
//             shipping : shipping(),
//             status : 'pending',
//             payment_status : paymentStatus,
//             discount : 0,
//          }

//          fetch(`${apiUrl}/save-order`, {
//              method: 'POST',
//              headers: {
//                  'Authorization': `Bearer ${userToken()}`,
//                  'Content-Type': 'application/json',
//                  'Accept' : 'application/json'
//              },
//              body:JSON.stringify(newFormData)
//          })
//          .then(response => response.json())
//          .then(result => {
//              if (result.status == 200) {
//                  console.log('Order saved successfully:', result);
//              } else {
//                  console.error('Error saving order:', result);
//              }
//          })
//          .catch(error => {
//              console.error('Error:', error);
//          });
        
//         if(paymentMethod == 'code'){
//             console.log(formData);
//         }
//     }
//   return (
//     <Layout>
//         <div className="container">
//           <div className="col-md-12">
//                 <nav aria-label="breadcrumb ">
//               <ol className="breadcrumb">
//                 <li className="breadcrumb-item"><Link to="/">Home</Link></li>

//                 <li className="breadcrumb-item active" aria-current="page">CheakOut</li>
//               </ol>
//             </nav>
//                 </div>

                
//                 <div className="row">
//                     <form onSubmit={procesCheakOut}>
//                     <div className="col-md-7">                   
//                         <div className='col-md-12'>
//                             <h3 className='border-bottom pb-3'><strong>Billing Detail</strong></h3>
//                         </div>
//                     <div className="row pt-3">
                      
//                         <div className="col-md-6">
//                             <div className='mb-3'>
//                                 <input type="text" 
//                                 {
//                                     ...register('name' ,{
//                                         required: 'Name is required'
//                                     })
//                                 }
//                                  className={`form-control ${errors.name && 'is-invalid'}`}
//                                 name='Name' placeholder='Name'/>
//                                 {errors.name && <p className='invalid-feedback'>{errors.name?.message}</p>}
//                             </div>
//                         </div>
//                         <div className="col-md-6">
//                             <div className='mb-3'>
//                                 <input type="text"
//                                 {
//                                     ...register('email' ,{
//                                         required: 'Email is required',
//                                         pattern: {
//                                             value: /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/,
//                                             message: 'Email is not valid'
//                                         }
//                                     })
//                                 }
//                                  className={`form-control ${errors.email && 'is-invalid'}`}
//                                   name='Email' placeholder='Email'/>
//                                 {errors.email && <p className='invalid-feedback'>{errors.email?.message}</p>}
//                             </div>
//                         </div>

//                         <div className="mb-3">
//                             <textarea name="" id="" 
//                             {
//                                 ...register('address' ,{
//                                     required: 'Address is required'
//                                 })
//                             }
//                             className={`form-control ${errors.address && 'is-invalid'}`}
//                             rows={3} placeholder='Address'>
//                             </textarea>
//                             {errors.address && <p className='invalid-feedback'>{errors.address?.message}</p>}
//                         </div>

//                         <div className="col-md-6">
//                             <div className='mb-3'>
//                                 <input type="text"
//                                 {
//                                     ...register('city' ,{
//                                         required: 'City is required'
//                                     })
//                                 }
//                                  className={`form-control ${errors.city && 'is-invalid'}`}
//                                  name='City' placeholder='City'/>
//                                  {errors.city && <p className='invalid-feedback'>{errors.city?.message}</p>}
//                             </div>
//                         </div>

//                         <div className="col-md-6">
//                             <div className='mb-3'>
//                                 <input type="text"
//                                 {
//                                     ...register('zip' ,{
//                                         required: 'Zip is required'
//                                     })
//                                 }
//                                  className={`form-control ${errors.zip && 'is-invalid'}`}
//                                  name='Zip' placeholder='Zip'/>
//                                  {errors.zip && <p className='invalid-feedback'>{errors.zip?.message}</p>}
//                             </div>
//                         </div>

//                         <div className="col-md-6">
//                             <div className='mb-3'>
//                                 <input type="text"
//                                 {
//                                     ...register('mobile' ,{
//                                         required: 'Mobile is required'
//                                     })
//                                 }
//                                  className={`form-control ${errors.mobile && 'is-invalid'}`}
//                                  name='Mobile' placeholder='Mobile'/>
//                                  {errors.mobile && <p className='invalid-feedback'>{errors.mobile?.message}</p>}
//                             </div>
//                         </div>
//                         <div className="col-md-6">
//                             <div className='mb-3'>
//                                 <input type="text" 
//                                 {
//                                     ...register('state' ,{
//                                         required: 'State is required'
//                                     })
//                                 }
//                                 className={`form-control ${errors.state && 'is-invalid'}`}
//                                 name='State' placeholder='State'/>
//                                 {errors.state && <p className='invalid-feedback'>{errors.state?.message}</p>}
//                             </div>
//                         </div>
//                     </div>
//                     </div>

//                     <div className="col-md-5">
//                         <h4><strong>Items</strong></h4>

//                         <table className='table'>
//                                     <tbody>
//                                         {
//                                             cartData && cartData.map(item =>{
//                                                 return (
//                                                     <tr>
//                                             <td width={100}>
//                                                 <img src={item.image_url} alt="" width={80} />
//                                             </td>
//                                             <td width={600}>
//                                                 <h4>
//                                                     {item.title}
//                                                 </h4>
//                                                 <div className='d-flex align-items-center pt-3'>
//                                                     <span>${item.price}</span>
//                                                     <div className='ps-3'>
//                                                        {item.size && <button className='btn btn-size'>{item.size}</button>}
//                                                     </div>
//                                                     <div className='ps-5'>X 1</div>
//                                                 </div>
//                                             </td>
                        
//                                             <td width={100} valign='middle'>
//                                                 <input style={{width: '100px'}} type="number" className='form-control' value={1} />
//                                             </td>
//                                            <td width={50} valign='middle'>
//                                             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-trash3" viewBox="0 0 16 16">
//                                             <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
//                                             </svg>
                        
//                                            </td>
//                                         </tr>
//                                                 )
//                                             })
//                                         }
                                        
                                    
//                                     </tbody>
//                                 </table>

//                          <div className="row ">
//                             <div className="col-md-12 py-3">
//                                 <div className='d-flex justify-content-between'>
//                                     <div>Sub Total</div>
//                                     <span>${subTotal()}</span>
//                                 </div>

//                                 <div className='d-flex justify-content-between py-2 border-bottom'>
//                                     <div>Shipping</div>
//                                     <span>${shipping()}</span>
//                                 </div>
//                                 <div className='d-flex justify-content-between py-2 border-bottom'>
//                                     <div><strong>Grand Total</strong></div>
//                                     <span>${gradTotal()}</span>
//                                 </div>
                        
//                             </div>
//                     </div>

//                     {/* paynow */}

//                     <div className='py-4'>
//                         <h3><strong>Payment Methods</strong></h3>

//                         <div className='py-3'>
//                            <input type="radio" onClick={handlePayments} checked={payMentMethod == 'stripe'} value={'stripe'} />
//                            <label className='ps-2' htmlFor="">Stripe</label>

//                            <input className='ms-2' type="radio" onClick={handlePayments} checked ={payMentMethod == 'code'} value={'code'} />
//                            <label className='ps-2' htmlFor="">CODE</label>
//                         </div>

//                         <button className='btn btn-primary'>
//                             Pay Now
//                         </button>
//                     </div>



//                     </div>
//                     </form>
//                 </div>
//            </div>
//     </Layout>
//   )
// }

// export default Cheakout

// import CheakoutForm from './CheakoutForm'
// import Layout from './common/Layout'
// import { loadStripe } from '@stripe/stripe-js';
// import { Elements } from '@stripe/react-stripe-js';
// const stripePromise = loadStripe('STRIPE_PUBLIC_KEY');
// const Cheakout = () => {
//   return (
//     <Layout>
//       <Elements stripe={stripePromise}>   
//         <CheakoutForm/>
//     </Elements>
//     </Layout>
//   )
// }

// export default Cheakout

import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { STRIPE_PUBLIC_KEY } from './common/http';
import CheakoutForm from './CheakoutForm';

const stripePromise = loadStripe(STRIPE_PUBLIC_KEY);

const CheckoutPage = () => (
  <Elements stripe={stripePromise}>
    <CheakoutForm />
  </Elements>
);

export default CheckoutPage;
