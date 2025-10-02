import React from "react";
import { useAxios } from "../../hooks/useAxios";
import { FaHeart, FaStar } from "react-icons/fa";
import { SlBasketLoaded } from "react-icons/sl";
import { Link } from "react-router-dom";

function add(item) {
   let likes = JSON.parse(localStorage.getItem('likes')) || [];

   const exists = likes.some(likeItem => likeItem.id === item.id);

   if (!exists) {
      likes.push(item);
      localStorage.setItem('likes', JSON.stringify(likes));
      console.log('Item added:', item);
   } else {
      console.log('Item already exists:', item);
   }
}
// dsdnvfbxdfcgvbhjmkl,ljhgftdrsedtfghjkjhugyftdrtfgyhjkjhugtfrdtfghuj

const SavatCard = (item) => {
   const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
   const isAlreadyInCart = existingCart.some((i) => i.id === item.id);
   if (!isAlreadyInCart) {
      const updatedCart = [...existingCart, item];
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      console.log("Added to cart:", item);
   } else {
      console.log("Item already in cart:", item);
   }
};

const Cards = () => {
   const { data, loading, error } = useAxios({ url: "products" });

   if (loading) return <p>Loading...</p>;
   if (error) return <p>Error: {error.message}</p>;

   return (
      <div className="max-w-[1500px] m-auto mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 px-2">
         {data?.products?.slice(5, 35).map((item) => {
            const discountPercentage =
               typeof item.discountPercentage === "number" ? item.discountPercentage : 20;
            const baseOldPrice = Math.round(item.price / (1 - discountPercentage / 100));
            const inflatedOldPrice = Math.round(baseOldPrice * 1.2);
            const displayOldPrice = inflatedOldPrice;
            const currentPrice = item.price;

            return (
               <div
                  key={item.id}
                  className="relative border rounded-2xl shadow-md overflow-hidden group hover:shadow-lg transition"
               >
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                     -{discountPercentage}%
                  </span>

                  <div className="relative w-full h-56 overflow-hidden">
                     <img
                        src={item.thumbnail || item.images?.[0]}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                     />
                     <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-red-100 transition" onClick={() => add(item)}>
                        <FaHeart className="text-red-500 text-lg" />
                     </button>
                  </div>

                  <div className="p-3 flex flex-col justify-between h-56">
                     <div>
                        <h2 className="font-semibold text-base flex items-center gap-2 line-clamp-1">
                           {item.title}
                           {item.rating >= 4.5 && <FaStar className="text-yellow-400" />}
                        </h2>

                        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                           {item.description}
                        </p>
                     </div>

                     <div className="flex justify-between items-center mt-2">
                        <div>
                           <p className="text-black font-bold text-xl">
                              {currentPrice.toLocaleString()} сум
                           </p>
                           <p className="text-gray-400 text-base line-through">
                              {displayOldPrice.toLocaleString()} сум
                           </p>
                        </div>

                        <button
                           onClick={() => SavatCard(item)}
                           className="text-2xl text-blue-600 hover:scale-110 transition-transform duration-300"
                           aria-label={`Add ${item.title} to cart`}
                        >
                           <SlBasketLoaded />
                        </button>
                     </div>
                  </div>
               </div>
            );
         })}
      </div>
   );
};

export default Cards;
