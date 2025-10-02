import React, { useEffect, useState } from "react";
import { FaHeart, FaStar } from "react-icons/fa";
import { SlBasketLoaded } from "react-icons/sl";

const Like = () => {
   const [cartItems, setCartItems] = useState([]);

   useEffect(() => {
      const items = JSON.parse(localStorage.getItem("likes")) || [];
      setCartItems(items);
   }, []);

   const removeLike = (item) => {
      const updatedLikes = cartItems.filter((i) => i.id !== item.id);
      setCartItems(updatedLikes);
      localStorage.setItem("likes", JSON.stringify(updatedLikes));
   };

   return (
      <div className="mt-40">
         <h1 className="text-xl text-center font-bold">like page</h1>
         <div className="p-4 grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

            {cartItems.length === 0 ? (
               <p className="col-span-full text-center text-gray-500">
                  No liked items.
               </p>
            ) : (
               cartItems.map((item) => {
                  const discountPercentage = item.discountPercentage || 0;
                  const currentPrice = item.price || 0;
                  const displayOldPrice = item.oldPrice || item.price;
                  return (
                     <div
                        key={item.id}
                        className="relative border rounded-2xl shadow-md overflow-hidden group hover:shadow-lg transition"
                     >
                        {discountPercentage > 0 && (
                           <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                              -{discountPercentage}%
                           </span>
                        )}

                        <div className="relative w-full h-56 overflow-hidden">
                           <img
                              src={item.thumbnail || item.images?.[0]}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                           />
                           <button
                              className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-red-100 transition"
                              onClick={() => removeLike(item)}
                           >
                              <FaHeart className="text-red-500 text-lg" />
                           </button>
                        </div>

                        <div className="p-3 flex flex-col justify-between h-56">
                           <div>
                              <h2 className="font-semibold text-base flex items-center gap-2 line-clamp-1">
                                 {item.title}
                                 {item.rating >= 4.5 && (
                                    <FaStar className="text-yellow-400" />
                                 )}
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
                                 className="text-2xl text-blue-600 hover:scale-110 transition-transform duration-300"
                                 aria-label={`Add ${item.title} to cart`}
                              >
                                 <SlBasketLoaded />
                              </button>
                           </div>
                        </div>
                     </div>
                  );
               })
            )}
         </div>
      </div>
   );
};

export default Like;
