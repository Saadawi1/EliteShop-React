import React, { useContext, useEffect, useState } from 'react'
import MainSlider from './MainSlider'
import CategorySlider from './CategorySlider'
import axios from 'axios';
import { Link } from 'react-router-dom';
import { CartContext } from '../Context/CartContext';
import toast from 'react-hot-toast';


export default function Home() {
    const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  async function getProducts() {
    try {
      let { data } = await axios.get("https://dummyjson.com/products");
      setProducts(data.products);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);
  return <>
  <MainSlider/>
  <CategorySlider/>
  <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {products.slice(0,12).map((product , index) => (
    <div
      key={index}
      className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition duration-300 p-3 flex flex-col"
    >
      <div to={`productdetails/${product.id}`}>
        <img
          src={product.thumbnail}
          className="w-full h-48 object-contain mb-3 rounded-md"
          alt={product.title}
        />

        <h2 className="text-orange-500 text-sm capitalize mb-1">
          {product.category}
        </h2>

        <h2 className="font-semibold text-gray-800 text-base mb-2">
          {product.title.split(" ").slice(0, 2).join(" ")}
        </h2>

        <div className="flex justify-between items-center text-sm text-gray-700 mb-3">
          <h3 className="font-bold text-green-600">{product.price} $</h3>
          <h3 className="flex items-center gap-1">
            <i className="fas fa-star text-yellow-400"></i>{" "}
            {product.rating.toFixed(1)}
          </h3>
        </div>
      </div>

      <button
              onClick={() => {
                addToCart(product);
                toast.success(`${product.title} added to cart 🛒`, {
                  style: {
                    borderRadius: '10px',
                    background: '#333',
                    color: '#fff',
                  },
                });
              }}
              className="mt-auto cursor-pointer bg-orange-400/80 hover:bg-orange-600 text-white font-medium py-2 rounded-lg transition duration-300"
            >
              Add to Cart
            </button>
    </div>
  ))}
</div>

  </>
}
