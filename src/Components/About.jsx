import React from "react";
import aboutImage from '../assets/images/burgess-milner-OYYE4g-I5ZQ-unsplash.jpg';
import { Link } from "react-router-dom";
export default function About() {
  return (
    <section
      id="about"
      className="page min-h-screen flex flex-col items-center mt-10 justify-center  bg-gray-50"
    >
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-12">
        {/* الصورة */}
        <div className="flex-1">
          <img
            src={aboutImage} alt="About EliteShop"className="rounded-2xl shadow-2xl w-full h-80 md:h-96 object-cover transition-transform duration-500 hover:scale-105"/>
        </div>

        {/* نصوص */}
        <div className="flex-1 flex flex-col items-start gap-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            About EliteShop
          </h1>
          <p className="text-gray-700 text-base md:text-lg">
            EliteShop is a premium online store dedicated to providing
            top-quality products and an exceptional shopping experience. Our
            mission is to bring the best products to your doorstep with reliable
            service and elegance.
          </p>
          <p className="text-gray-700 text-base md:text-lg">
            We believe in innovation, quality, and customer satisfaction. Join
            thousands of happy customers who trust EliteShop for their shopping
            needs.
          </p>

          {/* مميزات المتجر */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
            <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300">
              <span className="text-orange-500 text-2xl">🚚</span>
              <p className="text-gray-800 font-semibold">
                Fast & Reliable Shipping
              </p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300">
              <span className="text-orange-500 text-2xl">💳</span>
              <p className="text-gray-800 font-semibold">
                Secure Payment Options
              </p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300">
              <span className="text-orange-500 text-2xl">⭐</span>
              <p className="text-gray-800 font-semibold">
                High-Quality Products
              </p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300">
              <span className="text-orange-500 text-2xl">📞</span>
              <p className="text-gray-800 font-semibold">
                24/7 Customer Support
              </p>
            </div>
          </div>

          {/* أرقام بارزة */}
          <div className="flex gap-8 mt-8">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-orange-500">
                10K+
              </p>
              <p className="text-gray-600 text-sm">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-orange-500">
                500+
              </p>
              <p className="text-gray-600 text-sm">Products</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-orange-500">
                5
              </p>
              <p className="text-gray-600 text-sm">Years of Experience</p>
            </div>
          </div>

          {/* زر للشراء */}
          
            <Link to='/product' className="mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-xl">
              Shop Now
            </Link>
          
        </div>
      </div>
    </section>
  );
}
