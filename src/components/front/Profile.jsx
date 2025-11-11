import React, { useEffect, useState } from 'react'
import Layout from '../common/Layout'
import UserSidbar from '../common/UserSidbar'
import { useForm } from 'react-hook-form'
import { apiUrl , userToken } from '../common/http'
import { toast } from 'react-toastify'
import Loader from '../common/Loader'
const Profile = () => {
    const [loader  , setLoader] = useState(true);
    const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
    } = useForm({
        defaultValues : async () => {
         await fetch(`${apiUrl}/get-profile-account`,{
            method : 'GET',
            headers : {
                'Content-Type': 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${userToken()}`
            }
        })
        .then(res => res.json())
        .then(result => {
            if(result.status == 200){
                setLoader(false)
                reset({
                    name : result.data.name,
                    email : result.data.email,
                    address : result.data.address,
                    city : result.data.city,
                    state : result.data.state,
                    zip : result.data.zip,
                    mobile : result.data.mobile
                })  
            }
            else{
                console.log('Somthing went wrong');
            }
        })
    }
    });
    const updateProfile = async(data)=>{
        await fetch(`${apiUrl}/update-profile`,{
            method : 'POST',
            headers : {
                'Content-Type': 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${userToken()}`
            },
            body: JSON.stringify(data)
        }).then(res => res.json())
        .then(result => {
            if(result.status  == 200){
                setLoader(false)
                toast.success(result.message);
                reset({
                    name : result.data.name,
                    email : result.data.email,
                    address : result.data.address,
                    city : result.data.city,
                    state : result.data.state,
                    zip : result.data.zip,
                    mobile : result.data.mobile
                })
            }
            else{
                console.log('Form errors');
            }
           
        })
    }
    useEffect(() =>{
        updateProfile();
        
    } ,[]);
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
                <div className="row">
                    {
                        loader == true && <Loader />
                    }

                    {
                        loader == false &&
                    
                    <form onSubmit={handleSubmit(updateProfile)}>
                    <div className="card shadow">
                        <div className="card-body p-4">
                        <div className="row">
                            <div className="col-md-6">
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>Name</label>
                                <input
                                
                                {
                                ...register('name',{
                                required : 'The name field required'
                                })  
                                }
                                
                                type="text" placeholder='Your Name' className={`form-control ${errors.name && 'is-invalid'}`}  />
                                {errors.name && <p className='invalid-feedback'>{errors.name?.message}</p>}
                            </div>
                            </div>

                            <div className="col-md-6">
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>Email</label>
                                <input
                                
                                {
                                ...register('email',{
                                required: "The email field is required",
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "Invalid email address"
                                        } 
                                })  
                                }
                                
                                type="text" placeholder='Enter Email' className={`form-control ${errors.email && 'is-invalid'}`} />
                                {errors.email && <p className='invalid-feedback'>{errors.email?.message}</p>}
                            </div>
                            </div>

                            <div className="col-md-6">
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>Address</label>
                                <input
                                
                                {
                                ...register('address',{
                                required : 'The address field required'
                                })  
                                }
                                
                                type="text" placeholder='Enter Address' className={`form-control ${errors.address && 'is-invalid'}`} />
                                {errors.address && <p className='invalid-feedback'>{errors.address?.message}</p>}
                            </div>
                            </div>

                        <div className="col-md-6">
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>City</label>
                                <input
                                
                                {
                                ...register('city',{
                                required : 'The city field required'
                                })  
                                }
                                
                                type="text" placeholder='Enter City' className={`form-control ${errors.city && 'is-invalid'}`}/>
                                {errors.city && <p className='invalid-feedback'>{errors.city?.message}</p>}
                            </div>
                            </div>

                        <div className="col-md-6">
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>State</label>
                                <input
                                
                                {
                                ...register('state',{
                                required : 'The state field required'
                                })  
                                }
                                
                                type="text" placeholder='Enter State' className={`form-control ${errors.state && 'is-invalid'}`}  />
                                {errors.state && <p className='invalid-feedback'>{errors.state?.message}</p>}
                            </div>


                            
                            </div>

                            <div className="col-md-6">
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>Mobile</label>
                                <input
                                
                                {
                                ...register('mobile',{
                                required : 'The state field required'
                                })  
                                }
                                
                                type="text" placeholder='Enter Mobile' className={`form-control ${errors.mobile && 'is-invalid'}`}/>
                                {errors.mobile && <p className='invalid-feedback'>{errors.mobile?.message}</p>}
                            </div>


                            
                            </div>

                            <div className="col-md-6">
                            <div className="mb-3">
                                <label htmlFor="" className='form-label'>Zip</label>
                                <input
                                
                                {
                                ...register('zip',{
                                required : 'The zip feild required'
                                })  
                                }
                                
                                type="text" placeholder='Enter Zip' className={`form-control ${errors.zip && 'is-invalid'}`} />
                                {errors.zip && <p className='invalid-feedback'>{errors.zip?.message}</p>}
                            </div>


                            
                            </div>
                        </div>                 
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary mb-5 mt-3">Update</button>
                    </form>
}
                </div>

                
              </div>
        </div>
    </div>
   </Layout>
  )
}

export default Profile
