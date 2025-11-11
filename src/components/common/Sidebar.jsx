import React, { useContext } from 'react'
import { AdminAuthContext } from '../context/AdminAuth'
import { Link } from 'react-router-dom';

const Sidebar = () => {

    const {logout} = useContext(AdminAuthContext);
  return (
    <div className="card shadow mb-5">
                    <div className="card-body p-5 sidebar">
                      <ul>
                        <li>
                          <a href="/admin/dashboard">Dashboard</a>
                        </li>
                        <li>
                          <Link to="/admin/categorise">Categorise</Link>
                        </li>

                        <li>
                          <a href="/admin/brand">Brands</a>
                        </li>
                        <li>
                          <a href="/admin/products">Products</a>
                        </li>

                        <li>
                          <a href="/admin/orders">Orders</a>
                        </li>

                        <li>
                          <a href="#">Users</a>
                        </li>

                        <li>
                          <a href="/admin/shipping">Shippings</a>
                        </li>

                        <li>
                          <a href="#">Change Password</a>
                        </li>

                        <li>
                          <a href="#">
                            <button onClick={logout} className='btn btn-secondary'>Logout</button>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
  )
}

export default Sidebar
