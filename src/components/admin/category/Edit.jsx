import React, { useState } from 'react'
import Sidebar from '../../common/Sidebar'
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { apiUrl, adminToken } from '../../common/http';
import { toast } from 'react-toastify';
import Layout from '../../common/Layout';
import { Link } from 'react-router-dom';
const Edit = () => {
    const navigate = useNavigate();
    const [disble , setDisble] = useState(false)
    const params = useParams();
    const [category , setCategory] = useState([]);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
      } = useForm({
        defaultValues: async ()=>{
         try {
            const res = await fetch(`${apiUrl}/categories/${params.id}`, {
              method: 'GET',
              headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${adminToken()}`
              }
            });
        
            const result = await res.json();
            console.log(result);
            if (result.status === 200) {
            setCategory(result.data)
            reset({
                name : result.data.name,
                status : result.data.status
            })
            } else {
              console.error("Something went wrong");
            }
          } catch (err) {
            console.error("Fetch error:", err);
          }
      }
      });
      const editCategorise = async (data)=>{
        setDisble(true)
        console.log(data);
         try {
      
            const res = await fetch(`${apiUrl}/categories/${params.id}`, {
              method: 'PUT',
              headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${adminToken()}`
              },
              body:JSON.stringify(data)
            });
        
            const result = await res.json(data);
            setDisble(false)
            if (result.status === 200) {
             toast.success(result.message)
             navigate('/admin/categorise')
            } else {
              console.error("Something went wrong");
            }
          } catch (err) {
            console.error("Fetch error:", err);
          }
      }
  return (
    <Layout>
      <div className="container">
            <div className="row">
              <div className='d-flex justify-content-between mt-5 pb-3'>
                    <h4 className='h4 pb-0 mb-0'>
                      Category / Edit
                    </h4>
                    <Link to = "/admin/categorise" className='btn btn-primary'>Back</Link>                   
                  </div>
              <div className="col-md-3">
                  <Sidebar />
              </div>
              

              <div className="col-md-9">
                <form onSubmit={handleSubmit(editCategorise)}>
                    <div className="card shadow">
                        <div className="card-body p-4">
                            <div className="mb-3">
                                <label htmlFor="title" className="form-label">Name</label>
                                <input
                                {
                                    ...register('name',{
                                        required : 'The Name Field required'
                                    })
                                } 
                                
                                type="text" 
                               className={`form-control ${errors.name && 'is-invalid'}`}
                                 placeholder="Enter title" required />
                                 {errors.name && <p className='invalid-feedback'>{errors.name?.message}</p>}
                            </div>

                                <div className="mb-3">
                                <label htmlFor="status" className="form-label">Status</label>
                                <select
                                {
                                    ...register('status',{
                                        required : 'Please select a status'
                                    })
                                } 
                                className={`form-control ${errors.status && 'is-invalid'}`} required>
                                    <option value="">Select Status</option>
                                    <option value="1">Active</option>
                                    <option value="0">Block</option>
                                </select>
                                {errors.status && <p className='invalid-feedback'>{errors.status?.message}</p>}
                                </div>
            </div>

            
            </div>
            <button disabled = {disble} type="submit" className="btn btn-primary mt-5">Update</button>
 
            </form>

            
      </div>
            </div>

            {/* <button className='btn btn-secondary' onClick={logout}>Logout</button> */}
        </div>
    </Layout>
  )
}

export default Edit

