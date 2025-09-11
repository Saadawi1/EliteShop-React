import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { CartContext } from "../Context/CartContext";
import toast from "react-hot-toast";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [filteredCategory, setFilteredCategory] = useState("All");
  const { addToCart } = useContext(CartContext);

  async function getProducts() {
    try {
      let { data } = await axios.get("https://dummyjson.com/products?limit=0");
      setProducts(data.products);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  const filteredProducts =
    filteredCategory === "All"
      ? products
      : products.filter((p) => p.category === filteredCategory);

  return (
    <>
      <h2 className="font-bold text-5xl mt-5 mb-5 text-center">All Products</h2>

      <div className="flex flex-wrap justify-center gap-3 mb-8 ">
        {["All", "beauty", "fragrances", "furniture", "groceries" ,"kitchen-accessories" , "mens-shirts" , "smartphones" ,].map(
          (category) => (
            <button
              key={category}
              onClick={() => setFilteredCategory(category)}
              className={`px-4 py-2 rounded-lg cursor-pointer font-medium transition ${
                filteredCategory === category
                  ? "bg-orange-500 text-white shadow-md"
                  : "bg-gray-100 hover:bg-orange-100 text-gray-700"
              }`}
            >
              {category}
            </button>
          )
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition duration-300 p-3 flex flex-col"
          >
            <img src={product.thumbnail}className="w-full h-48 object-contain mb-3 rounded-md"alt={product.title}/>
            <h2 className="text-orange-500 text-sm capitalize mb-1">{product.category}</h2>
            <h2 className="font-semibold text-gray-800 text-base mb-2">{product.title.split(" ").slice(0, 2).join(" ")}</h2>
            <div className="flex justify-between items-center text-sm text-gray-700 mb-3">
              <h3 className="font-bold text-green-600">{product.price} $</h3>
              <h3 className="flex items-center gap-1">
                <i className="fas fa-star text-yellow-400"></i>{" "}
                {product.rating.toFixed(1)}
              </h3>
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
            </button>          </div>
        ))}
      </div>
    </>
  );
}
