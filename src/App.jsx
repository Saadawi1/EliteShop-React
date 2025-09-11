import { useEffect, useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout'
import Home from './Components/Home'
import About from './Components/About'
import Product from './Components/Product'
import Cart from './Components/Cart'
import ContactUs from './Components/ContactUs'
import Notfound from './Components/Notfound'
import { CartProvider } from './Context/CartContext'
import { Toaster } from "react-hot-toast"   
import Checkout from './Components/Checkout'
import Loader from './Components/Loader'

let routers = createBrowserRouter([
  {path:'',element:<Layout/> , children:[
    {index:true,element:<Home/>},
    {path:'about',element:<About/>},
    {path:'product',element:<Product/>},
    {path:'cart',element:<Cart/>},
    {path:'contactus',element:<ContactUs/>},
    {path:'checkout',element:<Checkout/>},
    {path:'*',element:<Notfound/>},
  ]}
])
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // بعد 2 ثانية مثلاً، loader يختفي (ممكن تزود شرط للـAPI كمان)
    const timer = setTimeout(() => setLoading(false), 2000);

    return () => clearTimeout(timer);
  }, []);
  return <> 
  {loading ? <Loader/>:(

  <CartProvider>
  <RouterProvider router={routers}></RouterProvider>
  <Toaster position="top-left" reverseOrder={false} />
  </CartProvider>
  )}
  </>
}

export default App
