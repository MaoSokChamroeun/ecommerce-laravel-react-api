import React, { useEffect, useState } from 'react'
import ProductImg from '../../assets/images/Mens/eight.jpg';
import { apiUrl, adminToken } from '../common/http';
import { Link } from 'react-router-dom';
const LastestProduct = () => {
  const [productLatest , setProductLatest] = useState([]);

const latestProducts = async () => {
  const res = await fetch(apiUrl + '/get-latest-products', {
  method: 'GET',
  headers: {
    'Accept': 'application/json',
    'Authorization': `Bearer ${adminToken()}`
  },
})
  const result = await res.json();

  if (result.status === 200) {
    setProductLatest(result.data);
    console.log(result);
  } else {
    console.error(result.message || "Failed to load latest products");
  }
};

useEffect(() => {
  latestProducts();
}, []); // only once on mount

  return (
    <div>
      <>
      <section className='section-2 py-5'>
            <div className="container">
              <h2>
                New Arrival
              </h2>

              <div className="row mt-4">
                {productLatest && productLatest.map(product => {
                  return (
                    <div className="col-md-3 col-6" key={`products-${product.id}`}>
                  <div className="product card bordor-0">
                    <div className="card-img">
                      <Link to = {`product/${product.id}`}><img src={product.image_url} alt="" className='w-100' /></Link>
                    </div>
                    <div className="card-body pt-3 ms-4" >
                      <Link to = {`product/${product.id}`}>{product.title}</Link>
                      <div className="price">
                        ${product.price} &nbsp;
                        {product.compare_price && <span className='text-decoration-line-through'>${product.compare_price}</span>} 
                      </div>
                    </div>
                  </div>
                </div>
                  )
                })}

              </div>
            </div>
    </section>
      </>
    </div>
  )
}

export default LastestProduct
