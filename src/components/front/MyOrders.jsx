import React, { useEffect } from 'react'
import Layout from '../common/Layout'
import UserSidbar from '../common/UserSidbar'
import { apiUrl, userToken } from '../common/http'
import Loader from '../common/Loader'
import NoState from '../common/NoState'
import { Link } from 'react-router-dom'

const MyOrders = () => {
    const [orders , setOrders] = React.useState([]);
    const [loader , setLoader] = React.useState(false);

    
    const fectchGetOrders = async () =>{
        setLoader(true);
        const res =await fetch(`${apiUrl}/get-orders`,{
            method : 'GET',
            headers : {
                'Content-Type' : 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${userToken()}`
            }
        })

        const result = await res.json();
        if(result.status == 200){
            setLoader(false);
            console.log(result);
            setOrders(result.orders);
        }else{
            console.log('Somthing went wrong');
        }
    }

    useEffect(()=>{
        fectchGetOrders();
    },[]);
  return (
     <Layout>
    <div className="container">
        <div className="row">
             <div className='d-flex justify-content-between mt-5 pb-3'>
                    <h4 className='h4 pb-0 mb-0'>
                      My Account
                    </h4>
                  </div>
              <div className="col-md-3">
                  <UserSidbar />
              </div>

              <div className="col-md-9">
                <div className="card shadow">
                    <div className="card-body py-4">
                    <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">Customer</th>
                      <th scope="col">Email</th>
                      <th scope="col">Amount</th>
                      <th scope="col">Date</th>
                      <th scope="col">Payment</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loader === true && (
                      <tr>
                        <td colSpan="7" className="text-center">
                          <Loader />
                        </td>
                      </tr>
                    )}

                    {loader === false && orders.length === 0 && (
                      <tr>
                        <td colSpan="7" className="text-center">
                          <NoState text="Order Not Found" />
                        </td>
                      </tr>
                    )}

                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>
                         <Link to={`/account/orders-details/${order.id}`}>{order.id}</Link>
                          </td>
                        <td>{order.name}</td>
                        <td>{order.email}</td>
                        <td>{order.grand_total}</td>
                        <td>{order.created_at}</td>
                        <td>
                          {
                            order.payment_status == 'paid' ? 
                            <span className="badge bg-success">Paid</span> :
                            <span className="badge bg-danger">Not Paid</span>
                          }
                        </td>
                        <td>
                          {
                            order.status == 'pending' && <span className='badge bg-warning '>Pending</span>
                          }
                          {
                            order.status == 'shipped' && <span className='badge bg-warning '>Shipped</span>
                          }

                        {
                          order.status == 'delivered' && <span className='badge bg-success '>Delivered</span>
                        }
                          {
                          order.status == 'cancelled' && <span className='badge bg-danger '>Cancelled</span>
                        }
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
                    </div>
                </div>
              </div>
              
        </div>
    </div>
   </Layout>
  )
}

export default MyOrders
