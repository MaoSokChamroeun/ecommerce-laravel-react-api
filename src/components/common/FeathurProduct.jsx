import React, { useEffect, useState } from 'react'
import FeathurImg from '../../assets/images/Mens/eleven.jpg';
import { apiUrl , adminToken } from './http';
import { Link } from 'react-router-dom';

const FeathurProduct = () => {

  const [featured , setFeatured] = useState([]);

  const featuredProducts = async () => {
    await fetch(apiUrl + '/get-featured-products', {
      method : 'GET',
      headers : {
        'Accept': 'application/json',
        'Authorization': `Bearer ${adminToken()}`
      }
,    }).then(res => res.json())
        .then(result =>{
          if(result.status == 200){
            setFeatured(result.data);
            console.log(result);
          }else{
            console.log('Fetching error');
          }
        })
  }

  useEffect(() => {
    featuredProducts();
  },[]);
  return (
    <div>
      <div className="container">
        <h2>
            Feathur Product
        </h2>
        <div className="row mt-4">       
                {
                  featured && featured.map(featuredProduct => {
                    return (
                    <div className="col-md-3 col-6" key={`featured-${featuredProduct.id}`}>
                      <div className="product card bordor-0">
                      <div className="card-img">
                        <Link to = {`product/${featuredProduct.id}`}><img src={featuredProduct.image_url} alt="" className='w-100' /></Link>
                          </div>
                          <div className="card-body pt-3 ms-4">
                            <Link to = {`product/${featuredProduct.id}`}>{featuredProduct.title}</Link>
                            <div className="price">
                              ${featuredProduct.price} &nbsp;
                            {featuredProduct.compare_price && <span className='text-decoration-line-through'>${featuredProduct.compare_price}</span>}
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
  )
}

export default FeathurProduct
