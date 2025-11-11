import React, { useState } from 'react'
import { useEffect } from 'react'
import Layout from '../common/Layout'
import UserSidbar from '../common/UserSidbar'
import { apiUrl, userToken } from '../common/http'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import NoState from '../common/NoState'
import { Link } from 'react-router-dom'
const OrderDetail = () => {
    const [orders , setOrders] = useState([]);
    const [loader , setLoader] = useState(false);
    const [item , setItem] = useState([]);
    const param = useParams();
    
    const fetchOrder = () =>{
        fetch(`${apiUrl}/get-order-details/${param.id}`,{
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Accept' : 'application/json',
            'Authorization' : `Bearer ${userToken()}`
          }
        })
        .then(result => result.json())
        .then(result => {
          if(result.status == 200){
            setOrders(result.data);
            setItem(result.data.items);       
            setLoader(false);
    
          }
          else{
            toast.error(result.message);
            setLoader(false);
          }
    
        })
        .catch(error => {
          console.error('Error fetching order details:', error);
          setLoader(false);
        });
      }

      useEffect(() =>{
        fetchOrder();
      }, [])
  return (
     <Layout>
    <div className="container">
        <div className="row">
             <div className='d-flex justify-content-between mt-5 pb-3'>
                    <h4 className='h4 pb-0 mb-0'>
                      My Order
                    </h4>
                  </div>
              <div className="col-md-3">
                  <UserSidbar />
              </div>

              <div className="col-md-9">
                <div className="card shadow">
                      <div className="card-body">
                      <h3 className='fw-bold'>Order Summary</h3>
                    <hr />

                <div className="row">
                <div className="col-6">

                
                  {orders ? (
                    <>
                      <p><strong>Order ID : </strong> # {orders.id}</p>
                      <p><strong>Date : </strong>{orders.created_at}</p>
                      <p><strong>Status : </strong>
                      {
                        orders.status == 'pending' && <span className='badge bg-warning '>Pending</span>
                      }
                      {
                        orders.status == 'shipped' && <span className='badge bg-warning '>Shipped</span>
                      }

                        {
                        orders.status == 'delivered' && <span className='badge bg-success '>Delivered</span>
                      }
                        {
                        orders.status == 'cancelled' && <span className='badge bg-danger '>Cancelled</span>
                      }
                    </p>
                     <p><strong>Payment Method : </strong>
                    {orders.payment_method == 'stripe' ? <span className='badge bg-success '>STRIPE</span> : <span className='badge bg-success '>CODE</span>}
                    </p>
                    </>
                  ) : (
                    <p>{loader ? 'Loading order details...' : 'No order details available.'}</p>
                  )}
                </div>
                <div className="col-6">
                    <p><strong>Customer : </strong>{orders.name}</p>
                    <p><strong>Address : </strong>{orders.address} {orders.city}, {orders.zip}</p>
                    <p><strong>Contact : </strong>{orders.mobile}</p>
                </div>
              </div>

      <div class="row pt-5">
                    <h3 class="pb-2 "><strong>Items</strong></h3>
                    {
                    item && item.map((items) => {
                        return(
                            <div class="row justify-content-end" key={items.id}>
                        <div class="col-lg-12">
                        <div class="d-flex justify-content-between border-bottom pb-2 mb-2">
                            <div class="d-flex">
                                {items.product.image_url && <img class="img-fluid rounded me-3" src={items.product.image_url} alt="" style={{width: '65px', height: '65px', objectFit: 'cover'}} />}
                                <div class="d-flex flex-column">
                                    <div class="mb-2"><span>{items.name}</span></div>
                                    <div><button class="btn btn-size">{items.size}</button></div>
                                </div>
                            </div>
                            <div class="d-flex">
                                <div>x{items.qty}</div>
                                <div class="ps-3">${items.price}</div>
                            </div>
                        </div>
                        </div>
                    </div>
                        )
                    })
                    }
                    
                    <div class="row justify-content-end">
                        <div class="col-lg-12">
                        <div class="d-flex  justify-content-between border-bottom pb-2 mb-2">
                            <div>Subtotal</div>
                            <div>${orders.subtotal}</div>
                        </div>
                        <div class="d-flex  justify-content-between border-bottom pb-2 mb-2">
                            <div>Shipping</div>
                            <div>${orders.shipping}</div>
                        </div>
                        <div class="d-flex  justify-content-between border-bottom pb-2 mb-2">
                            <div><strong>Grand Total</strong></div>
                            <div>${orders.grand_total}</div>
                        </div>
                        </div>
                    </div>
                      </div>

            </div>
                </div>
              </div>
              
        </div>
    </div>
   </Layout>
  )
}

export default OrderDetail
