import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import swiperimg3 from "../imgs/swiperimg1.png";
import swiperimg2 from "../imgs/swiperimg2.png";
import swiperimg1 from "../imgs/swiperimg3.png";

const MySwiper = () => {
   const slides = [
      { id: 1, image: swiperimg1 },
      { id: 2, image: swiperimg2 },
      { id: 3, image: swiperimg3 },
   ];

   return (
      <div className="max-w-[1500px] mx-auto h-[500px] mt-43 pl-2 pr-2">
         <Swiper
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
               delay: 3000,
               disableOnInteraction: false,
            }}
            pagination={{
               clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="h-full"
         >
            {slides.map((slide) => (
               <SwiperSlide key={slide.id}>
                  <div
                     className="w-full h-full max-w-[1500px] mx-auto bg-cover rounded-2xl bg-center flex flex-col justify-center items-center text-white text-center"
                     style={{ backgroundImage: `url(${slide.image})` }}
                  >
                  </div>
               </SwiperSlide>
            ))}
         </Swiper>
      </div>
   );
};

export default MySwiper;
