
// import { useState } from 'react'
import Layout from '../common/Layout'
import Sidebar from '../common/Sidebar'
import Loader from '../common/Loader'


const Dashboard = () => {
  //  const [loader , setLoader] = useState(false)
  return (
    <Layout>
        <div className="container">
            <div className="row">
              <div className='d-flex justify-content-between mt-5 pb-3'>
                    <h4 className='h4 pb-0 mb-0'>
                      Dashboard
                    </h4>
                  </div>
              <div className="col-md-3">
                  <Sidebar />
              </div>
              <div className="col-md-9">
                <div className="row">
                  <div className="col-md-4">
                        <div className="card shadow">
                          <div className="card-body">
                            {/* {
                              loader && <Loader />  
                            } */}
                            <h2>1</h2>
                            <span>Users</span>
                          </div>
                            <div className="card-footer">
                              <a href="#">View Users</a>
                          </div>
                    </div>
                  </div>

                  <div className="col-md-4">
                        <div className="card shadow">
                          <div className="card-body">
                            <h2>0</h2>
                            <span>Orders</span>
                          </div>
                            <div className="card-footer">
                              <a href="#">View Orders</a>
                          </div>
                    </div>
                  </div>

                  <div className="col-md-4">
                        <div className="card shadow">
                          <div className="card-body">
                            <h2>1</h2>
                            <span>Products</span>
                          </div>
                            <div className="card-footer">
                              <a href="#">View Products</a>
                          </div>
                    </div>
                  </div>
                </div>

                
              </div>
            </div>

            {/* <button className='btn btn-secondary' onClick={logout}>Logout</button> */}
        </div>
    </Layout>
  )
}

export default Dashboard
