import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'

export default function Layout() {
  return <>
    <div className="mx-auto max-w-8xl ">
        <Navbar/>
        <Outlet></Outlet>
        <ScrollToTop/>
        <Footer/>
    </div>
  </>
}
