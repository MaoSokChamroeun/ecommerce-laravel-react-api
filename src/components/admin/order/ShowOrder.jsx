import React, { useState , useEffect } from 'react'
import Layout from '../../common/Layout'
import Sidebar from '../../common/Sidebar'
import { Link } from 'react-router-dom'
import { apiUrl , adminToken } from '../../common/http'
import { toast } from 'react-toastify'
import NoState from '../../common/NoState'
import Loader from '../../common/Loader'
const ShowOrder = () => {

  const [loader , setLoader] = useState(false);
  const [order , setOrder] = useState([]);

  const fetchOrder = () =>{
    setLoader(true);
    fetch(`${apiUrl}/orders` , {
      method: 'GET',
      headers : {
        'Accept' : 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken()}`
      }
    }).then((res) => res.json())
    .then(result =>{
      if(result.status == 200){
        setLoader(false);
        setOrder(result.data);
      }
      else{
        toast.error(result.message);
      }
    })
  }

  useEffect(() => {
    fetchOrder();
  }, []);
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
              
              <div className="col-9">
                <div className="table-responsive">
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

                    {loader === false && order.length === 0 && (
                      <tr>
                        <td colSpan="7" className="text-center">
                          <NoState text="Order Not Found" />
                        </td>
                      </tr>
                    )}

                    {order.map((orders) => (
                      <tr key={orders.id}>
                        <td>
                         <Link to={`/admin/orders/${orders.id}`}>{orders.id}</Link>
                          </td>
                        <td>{orders.name}</td>
                        <td>{orders.email}</td>
                        <td>{orders.grand_total}</td>
                        <td>{orders.created_at}</td>
                        <td>
                          {
                            orders.payment_status == 'paid' ? 
                            <span className="badge bg-success">Paid</span> :
                            <span className="badge bg-danger">Not Paid</span>
                          }
                        </td>
                        <td>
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
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
                </div>
                
              </div>

            </div>
        </div>
    </Layout>
  )
}

export default ShowOrder
