import React from 'react'
import SliderOneImg from '../../assets/images/banner-cpl-1.jpg';
import SliderTwoImg from '../../assets/images/banner-cpl--2.jpg';
import SliderThreeImg from '../../assets/images/banner-cpl-3.jpg';
import SliderFourImg from '../../assets/images/baner-cpl-4.jpg';
import { Swiper , SwiperSlide } from 'swiper/react';
const Hero = () => {
  return (
    <>
       <section className='section-1'>
      <Swiper
  spaceBetween={0}
  slidesPerView={1}          
  breakpoints={{
      1024: {
        slidesPerView: 1,
        spaceBetween: 0,
      }
    }}
  >               
    <SwiperSlide>
  <div
    className="content"
    style={{
      backgroundImage: `url(${SliderOneImg})`,
      width: '100%'
    }}
  >
  </div>
</SwiperSlide>
<SwiperSlide>
  <div
    className="content"
    style={{
      backgroundImage: `url(${SliderTwoImg})`,
      width: '100%'
    }}
  >
  </div>
</SwiperSlide>   
<SwiperSlide>
  <div
    className="content"
    style={{
      backgroundImage: `url(${SliderThreeImg})`,
      width: '100%'
    }}
  >
  </div>
</SwiperSlide> 
<SwiperSlide>
  <div
    className="content"
    style={{
      backgroundImage: `url(${SliderFourImg})`,
      width: '100%'
    }}
  >
  </div>
</SwiperSlide>            
    </Swiper>
    </section>
    </>
  )
}

export default Hero
