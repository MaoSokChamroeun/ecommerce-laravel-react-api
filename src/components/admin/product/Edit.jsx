import React, { useEffect } from 'react'
import Layout from '../../common/Layout'
import Sidebar from '../../common/Sidebar'
import {Link, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useForm } from 'react-hook-form'
import { useState,useRef , useMemo  } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiUrl, adminToken } from '../../common/http'
import JoditEditor from 'jodit-react'
const Edit = ({placeholder}) => {

  const edit = useRef(null);
  const [content , setContent] = useState('');
  const [disble , setDisble] = useState(false)
  const [categories , setCategories] = useState([]);
  const [isLoading , setIsLoading] = useState(true)
  const [brands , setBrands] = useState([]);
  const [sizes , setSizes] = useState([]);    
  const [sizeCheked, setSizeCheked] = useState([]);
  const [productImages , setProductImages] = useState([]);
  const params = useParams();
  const {id} = useParams();
  const productId = id;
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
        reset,
        formState: { errors },
      } = useForm({
              defaultValues: async ()=>{
               try {
                  const res = await fetch(`${apiUrl}/products/${params.id}`, {
                    method: 'GET',
                    headers: {
                      'Content-type': 'application/json',
                      'Accept': 'application/json',
                      'Authorization': `Bearer ${adminToken()}`
                    }
                  });
              
                  const result = await res.json();
               
                 if (result.status === 200) { 
                  
                  const product = result.data;  // <-- use data, not product
                  setSizeCheked(product.product_sizes.map(ps => ps.size_id || 0)); // if you need size IDs
                  setProductImages(product.product_images || []); // safe fallback
                  reset({
                    title: product.title,
                    status: product.status,
                    price: product.price,
                    compare_price: product.compare_price,
                    description: product.description,
                    short_description: product.short_description,
                    sku: product.sku,
                    barcode: product.barcode,
                    is_feat: product.is_feat,
                    category: product.category_id,
                    brand: product.brand_id,
                    qty: product.qty,
                    image_url: product.image_url,
                  });


                } else {
                  console.error("Something went wrong or no product found");
                }

                } catch (err) {
                  console.error("Fetch error:", err);
                }
            }
            });


        const saveProducts = async (data) => {
          setDisble(true);

          const formData = {
            ...data,
            description: content,
            
            category: parseInt(data.category),
            brand: parseInt(data.brand),
            price: parseFloat(data.price),
            qty: parseInt(data.qty),
            compare_price: parseFloat(data.compare_price),
            is_featured: data.is_feat === "yes" ? "yes" : "no",
            sku: data.sku || '',
            status: data.status || 0,
            short_description: data.short_description || '',
            barcode: data.barcode || '',
            image_url: data.image_url || '',
            
          };

          delete formData.is_feat;

          try {
            const res = await fetch(`${apiUrl}/products/${params.id}`, {
              method: 'PUT',
              headers: {
                'Content-type': 'application/json',
                Accept: 'application/json',
                Authorization: `Bearer ${adminToken()}`,
              },
              body: JSON.stringify(formData),
            });

            const result = await res.json();
            setDisble(false);

            if (res.ok && result.status === 200) {
              toast.success(result.message);
              navigate('/admin/products');
            } else if (result.errors) {
              Object.keys(result.errors).forEach((field) => {
                setError(field, {
                  type: 'manual',
                  message: result.errors[field][0],
                });
              });
              toast.error('Validation error occurred');
              console.error('Validation errors:', result.errors);
            } else {
              toast.error(result.message || 'Something went wrong');
              console.error('Unexpected error:', result);
            }
          } catch (err) {
            toast.error('Network error');
            console.error('Fetch error:', err);
          }
        };

// const saveProducts = async (data) => {
//       setDisble(true);
//       const formData = { ...data, "description" : content};
//       console.log(formData);
//       formData.category = parseInt(formData.category);
//       formData.brand = parseInt(formData.brand);
//       formData.price = parseFloat(formData.price);
//       formData.qty = parseInt(formData.qty);

//       formData.compare_price = parseFloat(formData.compare_price);
//       formData.is_feat = formData.is_feat === "yes" ? "yes" : "no";
//       delete formData.is_feat;

// try {
//   const res = await fetch(`${apiUrl}/products/${params.id}`, {
//     method: 'PUT',
//     headers: {
//       'Content-type': 'application/json',
//       Accept: 'application/json',
//       Authorization: `Bearer ${adminToken()}`,
//     },
//     body: JSON.stringify(formData),
//   });

//   if (res.ok) {
//     const result = await res.json();
//     if (result.status === 200) {
//       toast.success(result.message);
//       navigate('/admin/products');
//     } else if (result.errors) {
//       Object.keys(result.errors).forEach((field) => {
//         setError(field, { type: 'manual', message: result.errors[field][0] });
//       });
//     } else {
//       toast.error('Something went wrong');
//       console.error('Unexpected result:', result);
//     }
//   } else {
//     const errorResult = await res.json();
//     toast.error(errorResult.message || 'Failed to save product');
//     if (errorResult.errors) {
//       Object.keys(errorResult.errors).forEach((field) => {
//         setError(field, { type: 'manual', message: errorResult.errors[field][0] });
//       });
//     }
//   }
// } catch (err) {
//   toast.error('Network error');
//   console.error('Fetch error:', err);
// } finally {
//   setDisble(false);
// }

// };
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
        // const fetchSize = async () =>{
        //   try{
        //   const res = await fetch(`${apiUrl}/sizes`,{
        //         method : 'GET',
        //         headers: {
        //               'Content-type': 'application/json',
        //               'Accept': 'application/json',
        //               'Authorization': `Bearer ${adminToken()}`
        //             }
        //       });
        //       const result = await res.json();
        //       console.log(result);
        //       if(result.status == 200){
        //         setSizes(result.data);
        //       }else{
        //         console.error("Fetch Size Somthing went wrong");
        //       }
        //   }catch(err){
        //     console.error("Size Fetch Error : " , err)
        //   }
        // }
        
        const fetchSize = async () => {
  try {
    const res = await fetch(`${apiUrl}/sizes`, {
      headers: { Authorization: `Bearer ${adminToken()}` }
    });
    const result = await res.json();
    if (result.status === 200) {
      setSizes(result.data);
      return result.data; // Return the sizes data
    }
  } catch (err) {
    console.error("Size Fetch Error:", err);
  }
  return [];
};

const fetchProduct = async () => {
  try {
    const res = await fetch(`${apiUrl}/products/${params.id}`, {
      headers: { Authorization: `Bearer ${adminToken()}` }
    });
    const result = await res.json();
    
    if (result.status === 200) {
      // Extract size IDs from product_sizes
      const initialSizeIds = result.product.product_sizes.map(ps => ps.size_id);
      setSizeCheked(initialSizeIds);
      
      // Set other product data
      setContent(result.product.description || '');
      setProductImages(result.product.product_images || []);
      
      return {
        ...result.product,
        sizeIds: initialSizeIds
      };
    }
  } catch (error) {
    console.error("Error fetching product:", error);
  }
  return null;
};

      useEffect(() => {
        const loadData = async () => {
          setIsLoading(true);
          
          try {
            // Load all static data first (parallel loading)
            const [categoriesData, sizesData, brandsData] = await Promise.all([
              fetchCategories(),
              fetchSize(),
              fetchBrands()
            ]);
            // Then load the product data (depends on static data)
            const productData = await fetchProduct();

            // Debug logging
            console.log("Loaded data:", {
              categories: categoriesData,
              sizes: sizesData,
              brands: brandsData,
              product: productData
            });

            // Set initial category selection if product data exists
            if (productData && productData.category_id) {
              reset({
                ...productData,
                category: productData.category_id
              });
            }

          } catch (error) {
            console.error("Error loading data:", error);
            toast.error("Failed to load product data");
          } finally {
            setIsLoading(false);
          }
        };

        loadData();
      }, [params.id]);

    const handleFile = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!productId) {
          toast.error("Product ID is missing!");
          return;
        }


    const formData = new FormData();
    formData.append("image", file);
    formData.append("product_id", productId);
    setDisble(true);
    try {
      const res = await fetch(`${apiUrl}/save-product-image`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${adminToken()}`,
          // Don't set Content-Type with FormData!
        },
        body: formData,
      });
      const result = await res.json();
      if (result.status === 200 && result.data) {
        setProductImages((prev) => [...prev, result.data]);
        toast.success("Image choose Uplaod successfully");
      } else {
        const errorMsg =
          result.errors?.image?.[0] || result.message || "Image upload failed";
        toast.error(errorMsg);
      }
    } catch (error) {
      toast.error("An unexpected error occurred: " + error.message);
    } finally {
      setDisble(false);
      e.target.value = "";
    }
  };
  // const deleteImage = async (id) => {
  //   const res = await fetch(`${apiUrl}/delete-product-image/${id}`,{
  //     method : 'DELETE',
  //     headers : {
  //       'Content-type': 'application/json',
  //         'Accept': 'application/json',
  //         'Authorization': `Bearer ${adminToken()}`
  //     }
  //   });
  //   const result = await res.json();
  //   if(result.status == 200){
  //     const newProductImages = productImages.filter(productImage => productImage.id != id);
  //     setProductImages(newProductImages);
  //     toast.success(result.message);
  //   }else{
  //     toast.error(result.message || "Something went wrong");
  //   }
  // }
      const changeImage = async (image) => {
      const res = await fetch(`${apiUrl}/change-product-default-image?product_id=${params.id}&image=${image}`, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${adminToken()}`
        },
      });

  const result = await res.json();

  if (result.status === 200) {
    toast.success(result.message);
  } else {
    toast.error(result.message || "Something went wrong");
  }
};

      const deleteImage = async (id) =>{

      if(confirm('Are you sure you want to delete ?')){
          const res = await fetch(`${apiUrl}/delete-product-image/${id}`,{
          method : 'DELETE',
          headers:{
            'Content-type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${adminToken()}`
          }
        })

  const result = await res.json();
  
     if(result.status == 200){

      const newProductImages = productImages.filter(productImage => productImage.id != id);

      setProductImages(newProductImages);

      toast.success(result.message);

     }else{
       toast.error(result.message);
     }

}
}
        
  return (
    <Layout>
      <div className="container">
        <div className="row">
         <div className='d-flex justify-content-between mt-5 pb-3'>
                    <h4 className='h4 pb-0 mb-0'>
                      Product / Edit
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
                                        {/* {sizes && sizes.map(size => {
                                          return (
                                            <div className="form-check-inline ms-2" key={`psize-${size.id}`}>
                                              <input 
                                                {...register('sizes')}
                                                className="form-check-input ms-2" 
                                                type="checkbox" 
                                                checked={sizeCheked.includes(size.id)}
                                                onChange={(e) => {
                                                  if (e.target.checked) {
                                                    setSizeCheked([...sizeCheked, size.id]);
                                                  } else {
                                                    setSizeCheked(sizeCheked.filter(sid => size.id !== sid));
                                                  }
                                                }}
                                                value={size.id}
                                                id={`sizes-${size.id}`}
                                              />
                                              <label className="form-check-label ms-2" htmlFor={`sizes-${size.id}`}>
                                                {size.name}
                                              </label>
                                            </div>
                                          );
                                        })}                               */}
                                    {!isLoading && sizes.length > 0 ? (
                                        sizes.map(size => (
                                          <div className="form-check-inline ms-2" key={`psize-${size.id}`}>
                                            <input 
                                              {...register('sizes')}
                                              className="form-check-input ms-2" 
                                              type="checkbox" 
                                              checked={sizeCheked.includes(size.id)}
                                              onChange={(e) => {
                                                if (e.target.checked) {
                                                  setSizeCheked([...sizeCheked, size.id]);
                                                } else {
                                                  setSizeCheked(sizeCheked.filter(sid => sid !== size.id));
                                                }
                                              }}
                                              value={size.id}
                                              id={`sizes-${size.id}`}
                                            />
                                            <label className="form-check-label ms-2" htmlFor={`sizes-${size.id}`}>
                                              {size.name}
                                            </label>
                                          </div>
                                        ))
                                      ) : (
                                        <div>Loading sizes...</div>
                                      )}
                                          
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
                                    <option value="yes">Yes</option>
                                    <option value="no">No</option>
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
                                            productImages && productImages.map(productImage => (
                                              <div className="col-md-3" key={productImage.id}>
                                                <div className="card shadow">
                                                  <img src={productImage.image_url} alt="" className='w-100' />
                                                </div>
                                                <button type='button' className='btn btn-danger mt-3 w-100' onClick={() => deleteImage(productImage.id)}>Delete</button>
                                                <button type='button' className='btn btn-secondary mt-3 w-100' onClick={() => changeImage(productImage.image)}>Set as Default</button>
                                              </div>
                                            ))
                                          }

                                    </div>
                                    </div>
                                    
                                  </div>
                                </div>
                              </div>

                                
            </div>

            
            </div>

            <button disabled = {disble} type="submit" className="btn btn-primary mb-5 mt-3">Update</button>
 
            </form>

            
      </div>
        </div>
      </div>
    </Layout>
  )
}

export default Edit
