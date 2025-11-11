import React from 'react'
import Header from './Header'
import Footer from './Footer'

const Layout = ({children}) => {
  return (
    <>
    <Header />
    {/* all code in this blog */}
         {children}
    <Footer />
    </>
  )
}

export default Layout
