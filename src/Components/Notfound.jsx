import React from 'react'
import { Link } from 'react-router-dom'

export default function Notfound() {
  return <>
  <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 text-center px-4">
    <h1 className="text-[6rem] md:text-[10rem] font-extrabold text-gray-800">404</h1>
    <p className='text-lg md:text-2xl text-gray-600 mb-6'>Oops! The page you’re looking for doesn’t exist.</p>
    <Link
          to="/"
          className="px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg shadow-md hover:bg-orange-600 transition transform hover:scale-105"
          >
          Go Back Home
        </Link>
        </div>
          </>
}
