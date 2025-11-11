import React, { useContext } from 'react'
import { AuthContext } from '../context/Auth'
import { Link } from 'react-router-dom';

const UserSidbar = () => {

    const {logout} = useContext(AuthContext);
  return (
    <div className="card shadow mb-5">
                    <div className="card-body p-5 sidebar">
                      <ul>
                        <li>
                          <Link to="/account">My Account</Link>
                        </li>

                        <li>
                          <Link to="/account/orders">Orders</Link>
                        </li>
                        <li>
                          <a href="/admin/products">Change Password</a>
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

export default UserSidbar
