import React, { useEffect, useState } from 'react'
import { data, Link, useParams } from 'react-router-dom'
import Layout from '../../common/Layout'
import Sidebar from '../../common/Sidebar'
import Loader from '../../common/Loader'
import { useForm } from 'react-hook-form'
import { adminToken, apiUrl } from '../../common/http'
const OrderDetail = () => {
    const [loader , setLoader] = useState(false);
    const [order , setOrder] = useState({});
    const [items , setItems] = useState([]);
    const params = useParams();

    const {
      register,
      handleSubmit,
      reset,
      formState: { errors },
    } = useForm();

    const fetchOrderDetail = async () =>{
      setLoader(true);
        const res = await fetch(`${apiUrl}/order-details/${params.id}` , {
            method: 'GET',
            headers: {
                'Accept' : 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminToken()}`
            },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        if(result.status == 200){
          setLoader(false);
            setOrder(result.data);
            setItems(result.data.items);
            reset({
              status: result.data.status,
              payment_status: result.data.payment_status
            })
        }
        else{
            console.log('Somthing went wrong');
        }
    }
    const updateOrder = async (data) => {
        setLoader(true);
        const res = await fetch(`${apiUrl}/update-order/${params.id}`, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${adminToken()}`
          },
          body: JSON.stringify(data) // Send form data
        });

        const result = await res.json();
        if (result.status == 200) {
          setOrder(result.data);
          setLoader(false);
          reset({
            status: result.data.status,
            payment_status: result.data.payment_status
          })
       
        } else {
          console.log('Something went wrong');
          setLoader(false);
        }
      }

    useEffect(() =>{
        fetchOrderDetail();
        updateOrder();
    },[])
  return (
    <Layout>
      <div className="container">
            <div className="row">
              <div className='d-flex justify-content-between mt-5 pb-3'>
                    <h4 className='h4 pb-0 mb-0'>
                      Category / Create
                    </h4>
                    <Link to = "/admin/categorise" className='btn btn-primary'>Back</Link>                   
                  </div>
              <div className="col-md-3">
                  <Sidebar />
              </div>

              <div className="col-md-6">
                <div className='card shadow'>
                  <div className="card-body">
                    {
                      loader == true && <Loader /> 
                    }
                    {
                      loader == false &&
                      <div>
                         <div className="row">
                      <div className="col-4">
                        <h5 className='h5'>Order ID : #{order && order.id ? order.id : 'N/A'}</h5>                        
                        {
                          order?.status === 'pending' && <span className='badge bg-warning'>Pending</span>
                        }
                        {
                          order?.status === 'shipped' && <span className='badge bg-warning'>Shipped</span>
                        }
                        {
                          order?.status === 'delivered' && <span className='badge bg-success'>Delivered</span>
                        }
                        {
                          order?.status === 'cancelled' && <span className='badge bg-danger'>Cancelled</span>
                        }
                      </div>
                      <div className="col-4">
                        <p className='text-muted'>Date</p>
                        {
                          order.created_at
                        }
                      </div>
                      <div className="col-4">
                        <p className='text-muted'>Payment Status</p>
                        {order.payment_status == 'paid' && <span className="badge bg-success">Paid</span>}
                           {order.payment_status == 'pending' && <span className="badge bg-warning">Pending</span>}
                              {order.payment_status == 'not paid' && <span className="badge bg-danger">No Paid</span>}
                      </div>
                     </div>
                     <div className="row">
                          <div className="col-md-4">
                            <div className="py-3">
                              <strong>{order.name}</strong>
                              <p>{order.email}</p>
                              <p>{order.address} {order.city} {order.state} {order.zip} </p>
                              </div>
                            </div> 

                            <div className="col-md-4">
                              <div className='text-secondary py-3'>
                                 <p><strong>Payment Method : </strong>
                                  {order.payment_method == 'stripe' ? <span className='badge bg-success '>STRIPE</span> : <span className='badge bg-warning '>CODE</span>}
                                  </p>
                              </div>
                              
                              
                              </div>                       
                     </div>

                     <div class="row pt-5">
                                  <h3 class="pb-2 "><strong>Items</strong></h3>
                                  {
                                    items && items.map((item) => {
                                      return(
                                         <div class="row justify-content-end" key={item.id}>
                                      <div class="col-lg-12">
                                        <div class="d-flex justify-content-between border-bottom pb-2 mb-2">
                                            <div class="d-flex">
                                              {item.product.image_url && <img class="img-fluid rounded me-3" src={item.product.image_url} alt="" style={{width: '65px', height: '65px', objectFit: 'cover'}} />}
                                              <div class="d-flex flex-column">
                                                  <div class="mb-2"><span>{item.name}</span></div>
                                                  <div><button class="btn btn-size">{item.size}</button></div>
                                              </div>
                                            </div>
                                            <div class="d-flex">
                                              <div>x{item.qty}</div>
                                              <div class="ps-3">${item.price}</div>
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
                                            <div>${order.subtotal}</div>
                                        </div>
                                        <div class="d-flex  justify-content-between border-bottom pb-2 mb-2">
                                            <div>Shipping</div>
                                            <div>${order.shipping}</div>
                                        </div>
                                        <div class="d-flex  justify-content-between border-bottom pb-2 mb-2">
                                            <div><strong>Grand Total</strong></div>
                                            <div>${order.grand_total}</div>
                                        </div>
                                      </div>
                                  </div>
                      </div>
                        </div>
                    }



                    </div>
                </div>
             
              </div>
            <div className="col-md-3">
                <div className="card shadow">
                  <div className="card-body p-4">
                    <form onSubmit={handleSubmit(updateOrder)}>
                      <div className="mb-3">
                        <label htmlFor="status" className='form-label'>Update Order Status</label>
                        <select  
                        {
                          ...register("status",{ required: true})
                        }
                        
                        id="status" className='form-select'>
                          <option value="pending">Pending</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="payment_status" className='form-label'>Payment Status</label>
                        <select
                        {
                          ...register("payment_status",{ required: true})
                        }
                        id="payment-status" className='form-select'>
                          <option value="paid">Paid</option>
                          <option value="not paid">Not Paid</option>
                          <option value="pending">Pending</option>
                         
                        </select>
                      </div>
                      <button className='btn btn-primary w-100'>Update</button>
                    </form>
                    </div>
                </div>
              </div>
              
            </div>
            
        </div>
        </Layout>
  )
}

export default OrderDetail
