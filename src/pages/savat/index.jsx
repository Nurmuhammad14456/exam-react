import React, { useState, useEffect } from "react";

const App = () => {
   const [cart, setCart] = useState([]);

   useEffect(() => {
      const saved = JSON.parse(localStorage.getItem("cart")) || [];
      setCart(saved);
   }, []);

   const removeFromCart = (item) => {
      const updated = cart.filter((i) => i.id !== item.id);
      setCart(updated);
      localStorage.setItem("cart", JSON.stringify(updated));
   };

   const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

   return (
      <div className="p-6 mt-20  mx-auto">
         <h1 className="text-2xl font-bold mb-4 text-center">Mahsulotlar</h1>

         <div className="border p-4 rounded">
            <h2 className="text-xl font-bold mb-4 text-center sm:text-left">
               Savat
            </h2>

            {cart.length === 0 ? (
               <p className="text-center text-gray-500">Savat bo'sh.</p>
            ) : (
               <ul className="space-y-4">
                  {cart.map((item) => (
                     <li
                        key={item.id}
                        className="flex flex-col sm:flex-row justify-center sm:justify-between items-center border p-2 rounded gap-2"
                     >
                        <img
                           src={item.images[0]}
                           alt={item.title}
                           className="w-full max-w-xs h-40 object-cover rounded mx-auto"
                        />

                        <div className="flex flex-col items-center sm:items-start text-center sm:text-left my-2 sm:my-0">
                           <h4 className="font-semibold">{item.title}</h4>
                           <p className="text-gray-600 text-sm">{item.price} USD</p>
                        </div>

                        <button
                           onClick={() => removeFromCart(item)}
                           className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                        >
                           O'chirish
                        </button>
                     </li>
                  ))}
               </ul>
            )}

            <div className="mt-4 font-bold text-center text-lg">
               Umumiy narx: {totalPrice} USD
            </div>
         </div>
      </div>
   );
};

export default App;
