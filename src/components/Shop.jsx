import React, { useEffect, useState } from 'react'
import Layout from './common/Layout'
import 'swiper/css';

import { Link ,  useSearchParams } from 'react-router-dom';
import { apiUrl , adminToken } from './common/http';
import Loader from './common/Loader';

const Shop = () => {
  const [categories , setCategories] = useState([]);
  const [brands , setBrands] = useState([]);
  const [products , setProducts] = useState([]);
  const [searchParams , setSearchParams] = useSearchParams();
  const [catCheked , setCatCheked] = useState(() =>{
    const category = searchParams.get('category');
    return category ? category.split(',') : [];
  });
  const [catBrands , setCatBrands] = useState(() =>{
    const brand = searchParams.get('brand');
    return brand ? brand.split(',') : [];
  });
  const [loader , setLoader] = useState(false); 
  
  
  const fetchCategory = () => {
    fetch(`${apiUrl}/get-categories`, {
      method : 'GET',
      headers : {
        'Content-Type' : 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`
      }
    })
    .then(res => res.json())
    .then(result => {
      if(result.status == 200){
        setCategories(result.data);
        console.log(result);
      }else{
        console.log('Somthing went wrong');
      }
    })
  }


  const fetchBrand = () => {
    
    fetch(`${apiUrl}/get-brands`, {
      method : 'GET',
      headers : {
        'Content-Type' : 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`
      }
    })
    .then(res => res.json())
    .then(result => {
      if(result.status == 200){
        setBrands(result.data);
        console.log(result);
      }else{
        console.log('Somthing went wrong');
      }
    })
  }
// const fetchCategory = () => {
//   const token = adminToken();
//   if(!token){
//     console.error("No token available");
//     return;
//   }

//   fetch(`${apiUrl}/get-categories`, {
//     method: 'GET',
//     headers: {
//       'Content-Type': 'application/json',
//       'Accept': 'application/json',
//       'Authorization': `Bearer ${token}`
//     }
//   })
//   .then(res => res.json())
//   .then(result => {
//     if(result.status === 200){
//       setCategories(result.data);
//     } else {
//       console.error('Failed to fetch categories', result);
//     }
//   })
//   .catch(err => console.error('Network error', err));
// }

// const fetchBrand = () => {
//   const token = adminToken();
//   if(!token){
//     console.error("No token available");
//     return;
//   }

//   fetch(`${apiUrl}/get-brands`, {
//     method: 'GET',
//     headers: {
//       'Content-Type': 'application/json',
//       'Accept': 'application/json',
//       'Authorization': `Bearer ${token}`
//     }
//   })
//   .then(res => res.json())
//   .then(result => {
//     if(result.status === 200){
//       setBrands(result.data);
//     } else {
//       console.error('Failed to fetch brands', result);
//     }
//   })
//   .catch(err => console.error('Network error', err));
// }


  const fetchProduct = () => {
  setLoader(true);
  let search = [];
  let params = '';

 if (catCheked.length > 0) {
  search.push(['categories', catCheked.join(',')]); // ✅ correct
}

if (catBrands.length > 0) {
  search.push(['brands', catBrands.join(',')]);     // ✅ correct
}


  if (search.length > 0) {
    params = new URLSearchParams(search).toString();
    setSearchParams(params);
  } else {
    setSearchParams({});
  }

  fetch(`${apiUrl}/products?${params}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${adminToken()}`
    }
  })
    .then(res => res.json())
    .then(result => {
      setLoader(false);
      if (result.status === 200) {
        setProducts(result.data);
      } else {
        console.log('Something went wrong');
      }
    })
    .catch(err => {
      setLoader(false);
      console.error('Network error:', err);
    });
};

const handleCategory = (e) => {
  const { checked, value } = e.target;
  setCatCheked(prev => checked ? [...prev, value] : prev.filter(id => id !== value));
};

const handleBrand = (e) => {
  const { checked, value } = e.target;
  setCatBrands(prev => checked ? [...prev, value] : prev.filter(id => id !== value));
};

  useEffect(() => {
  fetchCategory();
  fetchBrand();
}, []);

useEffect(() => {
  fetchProduct();
}, [catCheked, catBrands]);
  return (
    <>
      <Layout>
        
        <div className='container py-4'>
          <nav aria-label="breadcrumb ">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active" aria-current="page">Shop</li>
              </ol>
            </nav>

            <div className="row">
              <div className="col-md-3">
                <div className='card shadow border-0  mb-2'>
                 <div className='card-body p-4'>
                    <h1 className='mb-3'>
                    Categories
                  </h1>
                  <ul>
                    {categories && categories.map(category => (
                        <li className="mb-2" key={`category-${category.id}`}>
                          <input
                            type="checkbox"
                            value={category.id}
                            onChange={handleCategory}
                            checked={catCheked.includes(String(category.id))}
                          />
                          <label className="ps-2">{category.name}</label>
                        </li>
                      ))}
                  </ul>
                 </div>
                </div>

                 <div className='card shadow border-0  mb-2'>
                 <div className='card-body p-4'>
                    <h1 className='mb-3'>
                    Brand
                  </h1> 
                  <ul>
                    {brands && brands.map(brand => (
                      <li className="mb-2" key={`brand-${brand.id}`}>
                        <input
                          type="checkbox"
                          value={brand.id}
                          onChange={handleBrand}
                          checked={catBrands.includes(String(brand.id))}
                        />
                        <label className="ps-2">{brand.name}</label>
                      </li>
                    ))}
    
                  </ul>
                 </div>
                </div>
              </div>
              <div className="col-md-9" data-aos="fade-up">
                <div className="row" >
                  <div className='text-center'>
                    <h1>
                      {/* {
                        catCheked == false && catCheked.length < 0 && <NoState text ="Category not found"/>
                      } */}
                      
                      </h1>
                  </div>
                    {
                      loader == true && <Loader />
                    }
                  
                    {
                      products && products.map(product =>{
                        return(
                          <div className="col-md-4 col-6" key={`products-${product.id}`}>
                          <div className="product card bordor-0">
                          <div className="card-img">
                            <Link to = {`/product/${product.id}`}>
                              <img src={product.image_url} alt="" className='w-100' />
                            </Link>
                          </div>
                          <div className="card-body pt-3 ms-4">
                            <a href="">{product.title}</a>
                            <div className="price">
                              ${product.price} &nbsp;
                              {product.compare_price && <span className='text-decoration-line-through'>${product.compare_price}</span>} 
                            </div>
                          </div>
                        </div>
                        </div>
                        )
                      })
                    }

                </div>
              </div>
            </div>
        </div>
       
      </Layout>
    </>
  )
}

export default Shop
