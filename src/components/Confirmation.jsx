import React, { useEffect, useState } from 'react'
import Layout from './common/Layout'
import { apiUrl, userToken } from './common/http';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Loader from './common/Loader';


const Confirmation = () => {
  
  const [orders , setOrders] = useState(null);
  const [loading , setLoading] = useState(false);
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
        setLoading(false);

      }
      else{
        toast.error(result.message);
        setLoading(false);
      }

    })
    .catch(error => {
      console.error('Error fetching order details:', error);
      setLoading(false);
    });
  }

  useEffect(() =>{
    fetchOrder();
  },[param.id])

  return (
    <Layout>
      <div className="container py-5">
        {
          loading && <Loader />
        }
        

        {
          loading == false && orders &&
        <div>
            <div className="row">
              <h1 className='text-center text-success fw-bold'>Thanks You!</h1>
              <p className='text-center text-muted'>Your order has been placed successfully.</p>
            </div>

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
                    <p>{loading ? 'Loading order details...' : 'No order details available.'}</p>
                  )}
                </div>
                <div className="col-6">
                    <p><strong>Customer : </strong>{orders.name}</p>
                    <p><strong>Address : </strong>{orders.address} {orders.city}, {orders.zip}</p>
                    <p><strong>Contact : </strong>{orders.mobile}</p>
                </div>
              </div>

              <div className="row">
                <div className="col-12">
                  <table className="table-striped table-bordered table">
                    <thead className='table-light'>
                      <tr>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th width="150">Price</th>
                        <th width="150">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {item.map((item) => (
                        <tr key={item.id}>
                          <td>{item.name}</td>
                          <td>{item.qty}</td>
                          <td>${item.unit_price}</td>
                            <td>${item.price}</td>
                        </tr>
                      ))}
                  
                    </tbody>
                    <tfoot>
                      <tr>     
                        <td colSpan={3} className='text-end fw-bold'>SubTotal</td>
                        <td className='fw-bold'>${orders.subtotal}</td>
                      </tr>
                      <tr>     
                        <td colSpan={3} className='text-end fw-bold'>Shipping</td>
                        <td className='fw-bold'>${orders.shipping}</td>
                      </tr>
                      <tr>     
                        <td colSpan={3} className='text-end fw-bold'>Grand Total</td>
                        <td className='fw-bold'>${orders.grand_total}</td>
                      </tr>

                    </tfoot>
                  </table>

                  <div className="text-center">
                    <Link to={`/account/orders`} className='btn btn-primary '>View Order Detail</Link>
                    <Link to={`/`} className='btn btn-outline-secondary ms-2'>Continue Shopping</Link>
                  </div>
                </div>
              </div>

            </div>
            </div>
        </div>
        }

        {
          loading == false && !orders &&
          <div className="text-center">
            <h1 className='text-muted fw-bold'>Order Not Found</h1>
          </div>
        }
      </div>
    </Layout>
  )
}

export default Confirmation
