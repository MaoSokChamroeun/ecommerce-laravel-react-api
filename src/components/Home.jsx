import React from 'react'

import 'swiper/css';
import Footer from './common/Footer';

import LastestProduct from './common/LastestProduct';
import FeathurProduct from './common/FeathurProduct';
import Header from './common/Header';
import Hero from './common/Hero';
import Layout from './common/Layout';

const Home = () => {
  return (
    <>
      <Layout>
          <Hero />
          <LastestProduct />
          <FeathurProduct />
      </Layout>
    </>
  )
}

export default Home
