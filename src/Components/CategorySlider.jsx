import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";

// استايل react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function CategorySlider() {
  const [categories, setCategories] = useState([]);

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 6,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } },
    ],
  };

  async function getCategoriesWithImages() {
    try {
      // نجيب المنتجات كلها
      const { data } = await axios.get("https://dummyjson.com/products?limit=100");
      
      // نعمل grouping حسب الكاتيجوري
      const categoryMap = {};
      data.products.forEach((product) => {
        if (!categoryMap[product.category]) {
          categoryMap[product.category] = product.thumbnail; // ناخد أول صورة
        }
      });

      // نحولهم Array
      const categoriesArr = Object.entries(categoryMap).map(([name, image]) => ({
        name,
        image,
      }));

      setCategories(categoriesArr);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    getCategoriesWithImages();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="font-bold text-3xl mb-6 text-center text-orange-500">
        Shop by Categories
      </h2>
      <Slider {...settings}>
        {categories.map((category, index) => (
          <div
            key={index}
            className="p-4 text-center cursor-pointer transition transform hover:scale-105"
          >
            {/* الصورة */}
            <img
              src={category.image}
              alt={category.name}
              className="w-24 h-24 mx-auto mb-4 object-contain rounded-lg shadow"
            />
            {/* الاسم */}
            <div className="bg-orange-50 border border-orange-200 shadow-md rounded-xl py-6 flex items-center justify-center">
              <span className="capitalize font-semibold text-gray-700">
                {category.name}
              </span>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
