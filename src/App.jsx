import { BrowserRouter , Route , Routes } from 'react-router-dom'
import Home from './components/Home'
import Shop from './components/Shop'
import Product from './components/Product'
import Card from './components/Card'
import Cheakout from './components/Cheakout'
import Login from './components/admin/Login'
import { ToastContainer} from 'react-toastify'
import Dashboard from './components/admin/Dashboard'
import { AdminRequireAuth } from './components/admin/AdminRequireAuth'
import { RequireAuth } from './components/RequireAuth'

import {default as ShowCategorise} from './components/admin/category/Show'

import {default as CreateCategorise} from './components/admin/category/Create'
import {default as EditCategorise} from './components/admin/category/Edit'

import {default as ShowBrand} from './components/admin/brand/Show'
import {default as EditBrand} from './components/admin/brand/Edit'
import {default as CreateBrand} from './components/admin/brand/Create'

import {default as ShowProducts} from './components/admin/product/Show'
import {default as EditProduct} from './components/admin/product/Edit'
import {default as CreateProduct} from './components/admin/product/Create'
import {default as UserLogin} from './components/Login'

import Register from './components/Register'
import Profile from './components/front/Profile'
import Confirmation from './components/Confirmation'
import ShowOrder from './components/admin/order/ShowOrder'
import OrderDetail from './components/admin/order/OrderDetail'
import MyOrders from './components/front/MyOrders'

import Shipping from './components/admin/shipping/Shipping'

import{ default as OrderDetailFront} from './components/front/OrderDetail'
function App() {

  return (
    <>
      <BrowserRouter >
        <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/shop' element={<Shop />}/>
            <Route path='/product/:id' element={<Product />}/>
            <Route path='/card' element={<Card />}/>
             <Route path='/account' element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }/>

               <Route path='/account/orders' element={
              <RequireAuth>
                <MyOrders />
              </RequireAuth>
            }/>

             <Route path='/account/orders-details/:id' element={
                      <AdminRequireAuth>
                        <OrderDetailFront />
                      </AdminRequireAuth>
                    }/>
             <Route path='/cheakout' element={
              <RequireAuth>
                <Cheakout />
              </RequireAuth>
            }/>
            <Route path='/admin/login' element={<Login />}/>
            <Route path='/account/register' element={<Register />}/>
            <Route path='/account/login' element={<UserLogin />}/>
            <Route path='/admin/dashboard' element={
              <AdminRequireAuth>
                <Dashboard />
              </AdminRequireAuth>
            }/>

          <Route path='/admin/categorise/create' element={
                      <AdminRequireAuth>
                        <CreateCategorise />
                      </AdminRequireAuth>
                    }/>


                    <Route path='/admin/categorise/edit/:id' element={
                      <AdminRequireAuth>
                        <EditCategorise />
                      </AdminRequireAuth>
                    }/>

                     <Route path='/order/confirmation/:id' element={
                      <AdminRequireAuth>
                        <Confirmation />
                      </AdminRequireAuth>
                    }/>
                    <Route path='/admin/orders/:id' element={
                      <AdminRequireAuth>
                        <OrderDetail />
                      </AdminRequireAuth>
                    }/>

                    <Route path='/admin/orders' element={
                      <AdminRequireAuth>
                        <ShowOrder />
                      </AdminRequireAuth>
                    }/>

            <Route path='/admin/categorise' element={
              <AdminRequireAuth>
                <ShowCategorise />
              </AdminRequireAuth>
            }/>

               <Route path='/admin/brand' element={
                  <AdminRequireAuth>
                    <ShowBrand />
                  </AdminRequireAuth>
            }/>
                <Route path='/admin/brand/create' element={
                      <AdminRequireAuth>
                        <CreateBrand />
                      </AdminRequireAuth>
                    }/>

                    <Route path='/admin/brand/edit/:id' element={
                      <AdminRequireAuth>
                        <EditBrand />
                      </AdminRequireAuth>
                    }/>

                    <Route path='/admin/products/edit/:id' element={
                      <AdminRequireAuth>
                        <EditProduct />
                      </AdminRequireAuth>
                    }/>

           <Route path='/admin/products/create' element={
                      <AdminRequireAuth>
                        <CreateProduct />
                      </AdminRequireAuth>
                    }/>

                      <Route path='/admin/products' element={
                  <AdminRequireAuth>
                    <ShowProducts />
                  </AdminRequireAuth>
            }/>

            <Route path='/admin/shipping' element={
                      <AdminRequireAuth>
                        <Shipping />
                      </AdminRequireAuth>
                    }/>


        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  )
}

export default App
