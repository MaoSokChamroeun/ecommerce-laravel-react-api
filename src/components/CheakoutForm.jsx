import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useContext } from 'react'
import { CartContext } from './context/Card'
import { useForm } from 'react-hook-form'
import { apiUrl , userToken } from './common/http'
import { Link } from 'react-router-dom'
import { CardElement, useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
const CheakoutForm = () => {
const [payMentMethod, setPayMentMethod] = useState('code')
  const { cartData, subTotal, gradTotal, shipping } = useContext(CartContext)
  const [loading , setLoading] = useState(false);
  const [paymentStatus ,setPaymentStatus] = useState("");
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const handlePayments = (e) => {
    setPayMentMethod(e.target.value)
  }
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues : async () => {
             await fetch(`${apiUrl}/get-profile-account`,{
                method : 'GET',
                headers : {
                    'Content-Type': 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${userToken()}`
                }
            })
            .then(res => res.json())
            .then(result => {
                if(result.status == 200){
                    setLoading(false)
                    reset({
                        name : result.data.name,
                        email : result.data.email,
                        address : result.data.address,
                        city : result.data.city,
                        state : result.data.state,
                        zip : result.data.zip,
                        mobile : result.data.mobile
                    })  
                }
                else{
                    console.log('Somthing went wrong');
                }
            })
        }
  })

  // Process checkout
  const procesCheakOut = async (data) => {
    setLoading(true);
    setPaymentStatus("");
    if(payMentMethod == 'code') {
        saveOrder(data, 'not paid');
    } else{
    // Fetch the client secret from the server
    const response = await fetch(`${apiUrl}/create-payment-intent`, {
    method: "POST",
    headers: {
        'Content-type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : `Bearer ${userToken()}`
        },
        body: JSON.stringify({ amount: gradTotal()*100 }), 
        })

        const result = await response.json();

        if (!result.clientSecret) {
            setPaymentStatus("Unable to process payment. Please try again.");
            setLoading(false);
            return;
        }

        // Ensure Stripe and Elements are loaded
        if (!stripe || !elements) {
            setPaymentStatus("Stripe is not ready. Please try again later.");
            setLoading(false);
            return;
        }

        const clientSecret = result.clientSecret;
        const cardElement = elements.getElement(CardElement);

        const paymentResult = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: cardElement,
                billing_details: {
                    name: data.name,
                    email: data.email,
                    address: {
                        line1: data.address,
                        city: data.city,
                        state: data.state,
                        postal_code: data.zip,
                    },
                },
            },
        });

        if (paymentResult.error) {
        setPaymentStatus(`Payment failed: ${paymentResult.error.message}`);
        } else if (paymentResult.paymentIntent.status === "succeeded") {
            saveOrder(data,'paid');
            setPaymentStatus("Payment successful!");
        }
  }
}
 // Save order
const saveOrder = async (formData, paymentStatus) => {
  try {
    const newFormData = {
      ...formData,
      cart: cartData,
      subtotal: subTotal(),
      grand_total: gradTotal(), 
      shipping: shipping(),
      status: 'pending',
      payment_status: paymentStatus,
      payment_method : payMentMethod,
      discount: 0,
    };

    const res = await fetch(`${apiUrl}/save-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${userToken()}`,
      },
      body: JSON.stringify(newFormData),
    });
    const result = await res.json();
    if (res.status == 200) {
      setLoading(false);
      console.log('Order saved successfully');
      navigate(`/order/confirmation/${result.id}`);
    } else {
      console.error('Error saving order');
    }
  } catch (error) {
    console.error('Network or server error:', error);
  }
};
  return (
    <div className="container">
        <div className="col-md-12">
          <nav aria-label="breadcrumb ">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                CheakOut
              </li>
            </ol>
          </nav>
        </div>

        <div className="row">
          {/*  form submit */}
          <form onSubmit={handleSubmit(procesCheakOut)}>
            <div className="col-md-7">
              <div className="col-md-12">
                <h3 className="border-bottom pb-3">
                  <strong>Billing Detail</strong>
                </h3>
              </div>
              <div className="row pt-3">
                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      type="text"
                      {...register('name', {
                        required: 'Name is required',
                      })}
                      className={`form-control ${errors.name && 'is-invalid'}`}
                      placeholder="Name"
                    />
                    {errors.name && (
                      <p className="invalid-feedback">{errors.name?.message}</p>
                    )}
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      type="text"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value:
                            /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/,
                          message: 'Email is not valid',
                        },
                      })}
                      className={`form-control ${errors.email && 'is-invalid'}`}
                      placeholder="Email"
                    />
                    {errors.email && (
                      <p className="invalid-feedback">
                        {errors.email?.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mb-3">
                  <textarea
                    {...register('address', {
                      required: 'Address is required',
                    })}
                    className={`form-control ${
                      errors.address && 'is-invalid'
                    }`}
                    rows={3}
                    placeholder="Address"
                  ></textarea>
                  {errors.address && (
                    <p className="invalid-feedback">
                      {errors.address?.message}
                    </p>
                  )}
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      type="text"
                      {...register('city', {
                        required: 'City is required',
                      })}
                      className={`form-control ${errors.city && 'is-invalid'}`}
                      placeholder="City"
                    />
                    {errors.city && (
                      <p className="invalid-feedback">
                        {errors.city?.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      type="text"
                      {...register('zip', {
                        required: 'Zip is required',
                      })}
                      className={`form-control ${errors.zip && 'is-invalid'}`}
                      placeholder="Zip"
                    />
                    {errors.zip && (
                      <p className="invalid-feedback">{errors.zip?.message}</p>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      type="text"
                      {...register('mobile', {
                        required: 'Mobile is required',
                      })}
                      className={`form-control ${
                        errors.mobile && 'is-invalid'
                      }`}
                      placeholder="Mobile"
                    />
                    {errors.mobile && (
                      <p className="invalid-feedback">
                        {errors.mobile?.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      type="text"
                      {...register('state', {
                        required: 'State is required',
                      })}
                      className={`form-control ${errors.state && 'is-invalid'}`}
                      placeholder="State"
                    />
                    {errors.state && (
                      <p className="invalid-feedback">
                        {errors.state?.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-5">
              <h4>
                <strong>Items</strong>
              </h4>

              <table className="table">
                <tbody>
                  {cartData &&
                    cartData.map((item) => {
                      return (
                        <tr key={`cart-item-${item.id}`}>
                          <td width={100}>
                            <img src={item.image_url} alt="" width={80} />
                          </td>
                          <td width={600}>
                            <h4>{item.title}</h4>
                            <div className="d-flex align-items-center pt-3">
                              <span>${item.price}</span>
                              <div className="ps-3">
                                {item.size && (
                                  <button className="btn btn-size">
                                    {item.size}
                                  </button>
                                )}
                              </div>
                              <div className="ps-5">X 1</div>
                            </div>
                          </td>

                          <td width={100} valign="middle">
                            <input
                              style={{ width: '100px' }}
                              type="number"
                              className="form-control"
                              value={1}
                              readOnly
                            />
                          </td>
                          <td width={50} valign="middle">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              fill="currentColor"
                              className="bi bi-trash3"
                              viewBox="0 0 16 16"
                            >
                              <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
                            </svg>
                          </td>
                        </tr>
                      )
                    })}
                </tbody>
              </table>

              <div className="row ">
                <div className="col-md-12 py-3">
                  <div className="d-flex justify-content-between">
                    <div>Sub Total</div>
                    <span>${subTotal()}</span>
                  </div>

                  <div className="d-flex justify-content-between py-2 border-bottom">
                    <div>Shipping</div>
                    <span>${shipping()}</span>
                  </div>
                  <div className="d-flex justify-content-between py-2 border-bottom">
                    <div>
                      <strong>Grand Total</strong>
                    </div>
                    <span>${gradTotal()}</span>
                  </div>
                </div>
              </div>

              {/*  Payment methods */}
              <div className="py-4">
                <h3>
                  <strong>Payment Methods</strong>
                </h3>

                <div className="py-3">
                  <input
                    type="radio"
                    onChange={handlePayments}
                    checked={payMentMethod === 'stripe'}
                    value="stripe"
                  />
                  <label className="ps-2">Stripe</label>

                  <input
                    className="ms-2"
                    type="radio"
                    onChange={handlePayments}
                    checked={payMentMethod === 'code'}
                    value="code"
                  />
                  <label className="ps-2">CODE</label>
                </div>
                {
                    payMentMethod == "stripe" && 
                    <div className='border p-3'>
                        <CardElement />
                    </div>
                }

                <button disabled ={loading} type="submit" className="btn btn-primary">
                  {
                    loading ? 'Please wait...' : 'Pay Now'
                  }
                </button>
                {paymentStatus && <p className='alert alert-info mt-3'>{paymentStatus}</p>}
              </div>
            </div>
          </form>
        </div>
      </div>
  )
}

export default CheakoutForm
