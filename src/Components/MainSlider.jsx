import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import image1 from '../assets/images/pexels-mart-production-7679456.jpg';
import image2 from '../assets/images/pexels-karolina-grabowska-5632386.jpg';
import image3 from '../assets/images/pexels-mart-production-7679856.jpg';

export default function MainSlider() {
  const settings = {
    dots: true, // ✅ شغلنا الـ dots
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    appendDots: dots => (
      <div>
        <ul className="flex justify-center mt-2 md:hidden"> {dots} </ul>
      </div>
    ),
  };

  return (
    <div className="flex flex-col md:flex-row gap-2">
      {/* Main Slider */}
      <div className="w-full md:w-3/4">
        <Slider {...settings}>
          <img src={image1} className="w-full h-[250px] md:h-[500px] object-cover rounded-lg" alt="slide1" />
          <img src={image2} className="w-full h-[250px] md:h-[500px] object-cover rounded-lg" alt="slide2" />
          <img src={image3} className="w-full h-[250px] md:h-[500px] object-cover rounded-lg" alt="slide3" />
        </Slider>
      </div>

      {/* Side Images */}
      <div className="hidden md:flex md:w-1/4 flex-col gap-2">
        <img src={image3} className="w-full h-[245px] object-cover rounded-lg" alt="side1" />
        <img src={image1} className="w-full h-[245px] object-cover rounded-lg" alt="side2" />
      </div>
    </div>
  );
}
