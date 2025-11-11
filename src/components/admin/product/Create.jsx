import React, { useEffect } from 'react'
import Layout from '../../common/Layout'
import Sidebar from '../../common/Sidebar'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useForm } from 'react-hook-form'
import { useState,useRef , useMemo  } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiUrl, adminToken } from '../../common/http'
import JoditEditor from 'jodit-react'
const Create = ({placeholder}) => {

  const edit = useRef(null);
  const [content , setContent] = useState('');
  const [disble , setDisble] = useState(false)
  const [categories , setCategories] = useState([]);
  const [brands , setBrands] = useState([]);
  const [gallery , setGallery] = useState([]);
  const [sizes , setSizes] = useState([]);    
  const [sizeCheked, setSizeCheked]= useState([]);
  const [galleryImage , setGalleryImage] = useState([]);
  const navigate = useNavigate();

  const config =useMemo(() => ({
    readonly : false,
    placeholder: placeholder || 'Start typings....'
  }),
  [placeholder]
);
     const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
      } = useForm();

const saveProducts = async (data) => {
  setDisble(true);

  const formData = { ...data, "description" : content , "gallery" : gallery };
  console.log(formData);

  // Before fetch:
formData.category = parseInt(formData.category);
formData.brand = parseInt(formData.brand);
formData.price = parseFloat(formData.price);
formData.qty = parseInt(formData.qty);

formData.compare_price = parseFloat(formData.compare_price);
formData.is_featured = formData.is_feat === "1" ? "yes" : "no";
delete formData.is_feat;

try {
  const res = await fetch(`${apiUrl}/products`, {
    method: 'POST',
    headers: {
      'Content-type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${adminToken()}`,
    },
    body: JSON.stringify(formData),
  });

  if (res.ok) {
    const result = await res.json();
    if (result.status === 200) {
      toast.success(result.message);
      navigate('/admin/products');
    } else if (result.errors) {
      Object.keys(result.errors).forEach((field) => {
        setError(field, { type: 'manual', message: result.errors[field][0] });
      });
    } else {
      toast.error('Something went wrong');
      console.error('Unexpected result:', result);
    }
  } else {
    const errorResult = await res.json();
    toast.error(errorResult.message || 'Failed to save product');
    if (errorResult.errors) {
      Object.keys(errorResult.errors).forEach((field) => {
        setError(field, { type: 'manual', message: errorResult.errors[field][0] });
      });
    }
  }
} catch (err) {
  toast.error('Network error');
  console.error('Fetch error:', err);
} finally {
  setDisble(false);
}

};

      const fetchCategories = async () =>{
        try {
            const res = await fetch(`${apiUrl}/categories`, {
              method: 'GET',
              headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${adminToken()}`
              }
             
            });
        
            const result = await res.json();
           
            if (result.status === 200) {
             setCategories(result.data);
            } else {
              console.error("Something went wrong");
            }
          } catch (err) {
            console.error("Fetch error:", err);
          }
      }
      const fetchBrands = async () =>{
        try{
        const res = await fetch(`${apiUrl}/brands`,{
              method : 'GET',
              headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${adminToken()}`
                  }
            });
            const result = await res.json();
            console.log(result);
            if(result.status == 200){
              setBrands(result.data);
            }else{
              console.error("Brands Somthing went wrong");
            }
        }catch(err){
          console.error("Brands Fetch Error : " , err)
        }
      }

       const fetchSize = async () =>{
        try{
        const res = await fetch(`${apiUrl}/sizes`,{
              method : 'GET',
              headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${adminToken()}`
                  }
            });
            const result = await res.json();
            console.log(result);
            if(result.status == 200){
              setSizes(result.data);
            }else{
              console.error("Fetch Size Somthing went wrong");
            }
        }catch(err){
          console.error("Size Fetch Error : " , err)
        }
      }
      useEffect(() =>{
        fetchCategories();
        fetchBrands();
        fetchSize();
      },[]);

      const handleFile = async (e) =>{
        const formData = new FormData();
        const file = e.target.files[0];
        formData.append("image", file);
        setDisble(true);
        const res = await fetch(`${apiUrl}/temp-images`,{
          method : 'POST',
          headers : {
            'Accept' : 'application/json',
            'Authorization' : `Bearer ${adminToken()}`
          },
          body: formData
        });


        const result = await res.json();
        if(result.status== 200){
         
           gallery.push(result.data.id);
           setGallery(gallery);
           console.log(result);
           galleryImage.push(result.data.image_url);
           setGalleryImage(galleryImage);
        }
         setDisble(false);
        e.target.value = "";
      }

      const deleteImage =(image)=>{
        const newGallery = galleryImage.filter(gallery => gallery != image);
        setGalleryImage(newGallery);
      }

  return (
    <Layout>
      <div className="container">
        <div className="row">
         <div className='d-flex justify-content-between mt-5 pb-3'>
                    <h4 className='h4 pb-0 mb-0'>
                      Product / Create
                    </h4>
                    <Link to = "/admin/products" className='btn btn-primary'>Back</Link>                   
                  </div>
          <div className="col-md-3">
            <Sidebar/>
          </div>

                <div className="col-md-9">
                <form onSubmit={handleSubmit(saveProducts)}>
                    <div className="card shadow">
                        <div className="card-body p-4">
                              <div className="mb-3">
                                  <label htmlFor="" className="form-label">Title</label>
                                  <input
                                  {
                                      ...register('title',{
                                          required : 'The title Field required'
                                      })
                                  } 
                                  type="text" 
                                className={`form-control ${errors.title && 'is-invalid'}`}
                                  placeholder="Enter title"/>
                                  {errors.title && <p className='invalid-feedback'>{errors.title?.message}</p>}

                                  
                              </div>
                            <div className="row">
                              <div className="col-md-6">
                                <div className="md-3">
                                      <label>Category</label>
                                      <select
                                      {
                                    ...register('category',{
                                        required : 'The category Field select'
                                          })
                                      } 
                                      className={`form-control ${errors.category && 'is-invalid'}`}>
                                        <option value="">Select Category</option>
                                        {
                                          categories && categories.map((category) =>{
                                            return(
                                              <option key={`category-${category.id}`} value={category.id}>{category.name}</option>
                                            )
                                          })
                                        }
                                      </select>
                                       {errors.category && <p className='invalid-feedback'>{errors.category?.message}</p>}

                                    </div>
                              </div>
                              <div className="col-md-6">
                                    <div className="md-3">
                                      <label>Brand</label>
                                      <select
                                      {
                                        ...register('brand' ,{
                                          required : 'The Brand field select'
                                        })
                                      }  
                                      className={`form-control ${errors.brand && 'is-invalid'}`}>
                                        <option value="">Select Category</option>
                                        {brands && brands.map((brand)  =>{
                                          return(
                                            <option key={`brand-${brand.id}`} value={brand.id}>{brand.name}</option>
                                          )
                                        })}
                                      </select>

                                      {errors.brand && <p className='invalid-feedback'>{errors.brand?.message}</p>}
                                    </div>
                              </div>

                              <div className='mb-3 mt-3'>
                                <label htmlFor="">Short-Description</label>
                                <textarea
                                {
                                  ...register('short_description',{
                                    required : 'Please enter shor-description'
                                  })
                                }
                                 className={`form-control ${errors.short_description && 'is-invalid'}`} placeholder='short-description' rows={3}></textarea>
                                 {errors.short_description && <p className='invalid-feedback'>{errors.short_description?.message}</p>}
                              </div>

                              <div className="mb-3">
                                <label htmlFor="" className='form-label'>Description</label>
                                <JoditEditor 
                                  ref={edit}
                                  value={content}
                                  config={config}
                                  onBlur={newContent => setContent(newContent)}
                                
                                  />
                              </div>

                              <div className="row">
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label htmlFor="" className='form-label'>Price</label>
                                    <input
                                    {
                                      ...register('price',{
                                        required : 'Please field price'
                                      })
                                    }
                                    type="text" placeholder='Enter Price' className={`form-control ${errors.price && `is-invalid`}`} />
                                    {errors.price && <p className='invalid-feedback'>{errors.price?.message}</p>}
                                  </div>
                                </div>

                                 <div className="col-md-6">
                                  <div className="mb-3">
                                    <label htmlFor="" className='form-label'>Dicounted Price</label>
                                    <input
                                    {
                                      ...register('compare_price',{
                                        required : 'Please field Discount-Price'
                                      })
                                    }
                                    type="text" placeholder='Enter Discount Price' className={`form-control ${errors.compare_price && 'is-invalid'}`} />
                                    {errors.compare_price && <p className='invalid-feedback'>{errors.compare_price?.message}</p>}
                                  </div>
                                </div>
                              </div>

                              <div className="row">
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label htmlFor="" className='form-label'>SKU</label>
                                    <input 
                                    {
                                      ...register('sku', {
                                        required: 'Please field SKU'
                                      })
                                    }
                                    type="text" placeholder='Enter SKU' className={`form-control ${errors.sku && 'is-invalid'}`} />
                                    {errors.sku && <p className='invalid-feedback'>{errors.sku?.message}</p>}
                                  </div>
                                </div>

                                 <div className="col-md-6">
                                  <div className="mb-3">
                                      <label htmlFor="barcode" className="form-label">Barcode</label>
                                      <input
                                        id="barcode"
                                        type="text"
                                        placeholder="Enter Barcode"
                                        {...register('barcode', {
                                          required: 'Please fill in the barcode',
                                        })}
                                        className={`form-control ${errors.barcode ? 'is-invalid' : ''}`}
                                      />
                                      {errors.barcode && <p className="invalid-feedback">{errors.barcode.message}</p>}
                                    </div>

                                </div>
                              </div>
                            </div>


                            <div className="row">
                                <div className="col-md-6">
                                  <div className="mb-3">
                                    <label htmlFor="" className='form-label'>Qty</label>
                                    <input
                                    
                                    {
                                    ...register('qty',{
                                      required : 'Please field Qty'
                                    })  
                                    }
                                    
                                    type="text" placeholder='Enter Qty' className={`form-control ${errors.qty && 'is-invalid'}`} />
                                    {errors.qty && <p className='invalid-feedback'>{errors.qty?.message}</p>}
                                  </div>
                                </div>

                                 <div className="col-md-6">
                                      <div className="mb-3">
                                            <label htmlFor="" className='form-label'>Status</label>
                                <select
                                {
                                    ...register('status',{
                                        required : 'Please select a status'
                                    })
                                } 
                                className={`form-control ${errors.status && 'is-invalid'}`}>
                                    <option value="">Select Status</option>
                                    <option value="1">Active</option>
                                    <option value="0">Block</option>
                                </select>
                                {errors.status && <p className='invalid-feedback'>{errors.status?.message}</p>}
                                    </div>
                                </div>


                                  <div className="mb-3">                         
                                      <label htmlFor="" >Size</label>
                                        {
                                          sizes && sizes.map((size) =>{
                                            return(
                                              
                                                <div className="form-check-inline ms-2" key={`psize-${size.id}`}>
                                                  <input 
                                                  {...register('sizes')}
                                                  className="form-check-input ms-2" 
                                                  type="checkbox" 
                                                  checked= {sizeCheked.includes(size.id)}
                                                  onChange={(e)=>{
                                                    if(e.target.checked){
                                                      setSizeCheked([...sizeCheked, size.id])
                                                    }
                                                    else{
                                                      setSizeCheked(sizeCheked.filter(sid => size.id != sid))
                                                    }
                                                  }}
                                                  value={size.id}
                                                  id={`sizes-${size.id}`}/>
                                                  <label className="form-check-label ms-2" htmlFor={`sizes-${size.id}`}>
                                                    {size.name}
                                                  </label>
                                                </div>
                                              
                                              
                                            )
                                          })
                                        }                                   
                                                      
                                </div>
                              </div>

                              <div className="row">
                                <div className="col-md-12">
                                  <div className="mb-3">
                                <label htmlFor="" className='form-label'>Feature</label>
                                <select
                                {
                                    ...register('is_feat',{
                                        required : 'The field is required'
                                    })
                                } 
                                className={`form-control ${errors.is_feat && 'is-invalid'}`}>
                                    <option value="">Select Feature</option>
                                    <option value="1">Yes</option>
                                    <option value="0">No</option>
                                </select>
                                {errors.is_feat && <p className='invalid-feedback'>{errors.is_feat?.message}</p>}
                                    </div>
                                </div>
                              </div>

                              <div className="row">
                                <div className="col-md-12">
                                  <h3 className='border-botton '>Gallery</h3>
                                  <div className="md-3">
                                    <label htmlFor="" className='form-lable'>Image</label>
                                    <div className="mt-3 mb-3">
                                       <input
                                       onChange={handleFile}
                                       type="file" className='form-control'  />
                                    </div>


                                    <div className="mb-3">
                                      <div className="row">
                                       {
                                        galleryImage && galleryImage.map((image, index) =>{
                                          return(
                                            <div className="col-md-3" key={`image-${index}`}>
                                              <div className="card shadow">
                                                <img src={image} alt="" className='w-100' />
                                                <button className='btn btn-danger' onClick={() => deleteImage(image)}>Delete</button>
                                              </div>
                                            </div>
                                          )
                                        })
                                       }
                                    </div>
                                    </div>
                                    
                                  </div>
                                </div>
                              </div>

                                
            </div>

            
            </div>

            <button disabled = {disble} type="submit" className="btn btn-primary mb-5 mt-3">Create</button>
 
            </form>

            
      </div>
        </div>
      </div>
    </Layout>
  )
}

export default Create
