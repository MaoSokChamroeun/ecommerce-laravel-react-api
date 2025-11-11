import React from 'react'
import Layout from '../../common/Layout'
import { useForm } from 'react-hook-form'

import { apiUrl, adminToken } from '../../common/http'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'
import Sidebar from '../../common/Sidebar'
const Shipping = () => {
    const [disble , setDisble] = useState(false)
     const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
      } = useForm({
        defaultValues : async () =>{
            fetch(`${apiUrl}/get-shipping`,{
                method : 'GET',
                headers : {
                    'Content-Type': 'application/json',
                    'Accept' : 'application/json',
                    'Authorization' : `Bearer ${adminToken()}`
                }
            })
            .then(res => res.json())
            .then(result =>{
                if(result.data == 200){
                    reset({
                        shipping_charges : result.data.shipping_charges
                    })
                }
            })
        }
      });

      const saveShipping = async (data)=>{
        setDisble(true)
            await fetch(`${apiUrl}/save-shipping`, {
              method: 'POST',
              headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${adminToken()}`
              },
              body:JSON.stringify(data)
            })
            .then(res => res.json())
            .then(result =>{
                if(result.status == 200){
                    toast.success(result.message)
                    reset({
                        shipping_charges : result.data.shipping_charges
                    })
                }else{
                    console.log("Error " . errors)
                }
            })
          
      }
  return (
     <Layout>
      <div className="container">
            <div className="row">
              <div className='d-flex justify-content-between mt-5 pb-3'>
                    <h4 className='h4 pb-0 mb-0'>
                      Shipping Charges
                    </h4>
                    <Link to = "/admin/categorise" className='btn btn-primary'>Back</Link>                   
                  </div>
              <div className="col-md-3">
                  <Sidebar />
              </div>
              

              <div className="col-md-9">
                <form onSubmit={handleSubmit(saveShipping)}>
                    <div className="card shadow">
                        <div className="card-body p-4">
                            <div className="mb-3">
                                <label htmlFor="title" className="form-label">Shipping</label>
                                <input
                                {
                                    ...register('shipping_charges',{
                                        required : 'The shipping Field required'
                                    })
                                } 
                                type="text" 
                               className={`form-control ${errors.shipping_charges && 'is-invalid'}`}
                                 placeholder="Shipping" required />
                                 {errors.shipping_charges && <p className='invalid-feedback'>{errors.shipping_charges?.message}</p>}
                            </div>

                                
            </div>

            
            </div>
            <button disabled = {disble} type="submit" className="btn btn-primary mt-5">Save</button>
 
            </form>

            
                </div>
            </div>
        </div>
    </Layout>
  )
}

export default Shipping
