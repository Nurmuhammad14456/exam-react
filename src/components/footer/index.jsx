import React from "react";
import { FaTelegram, FaYoutube, FaInstagram, FaFacebook } from "react-icons/fa";

const Footer = () => {
   return (
      <footer className="bg-gray-50 border-t border-gray-200 mt-20">
         <div className="max-w-[1500px] mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
            <div>
               <h3 className=" mb-3 font-bold">Контакты</h3>
               <p>
                  <a href="tel:+998785553500" className="text-blue-600 hover:underline">
                     Call-центр: <br />
                  </a>
                  <h1> +998-78 555-35-00</h1>
               </p>
               <p>
                  <a href="mailto:info@zon.uz" className="text-blue-600 hover:underline">
                     Эл. почта:   <br />
                  </a>
                  <h1> info@zon.uz</h1>
               </p>
               <p className="mt-2">
                  <span className="block">График работы:</span>
                  В будние — c 09:00 до 18:00 <br />
                  Суббота — c 09:00 до 18:00
               </p>
            </div>

            <div>
               <h3 className=" mb-3 font-bold">Мы в социальных сетях</h3>
               <div className="flex gap-4 mb-4">
                  <a href="#"><FaTelegram className="text-blue-500 text-3xl" /></a>
                  <a href="#"><FaYoutube className="text-red-500 text-3xl" /></a>
                  <a href="#"><FaInstagram className="text-pink-500 text-3xl" /></a>
                  <a href="#"><FaFacebook className="text-blue-700 text-3xl" /></a>
               </div>
               <div className="flex items-center gap-4">
                  <img src="/imgs/payme.png" alt="Payme" className="h-6" />
                  <img src="/imgs/click.png" alt="Click" className="h-6" />
               </div>
               <p className="text-gray-500 text-xs mt-3">
                  Интернет магазин Zon.uz 2017-2024. <br />
                  Все права защищены
               </p>
            </div>

            <div>
               <h3 className="font-bold mb-3">Компания</h3>
               <ul className="space-y-2">
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">О нас</a></li>
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Реквизиты</a></li>
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Контакты</a></li>
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Вакансии</a></li>
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Карта сайта</a></li>
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Публичная оферта</a></li>
               </ul>
            </div>

            <div>
               <h3 className="font-bold mb-3">Помощь</h3>
               <ul className="space-y-2">
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Вопросы и ответы</a></li>
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Условия рассрочки</a></li>
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Способ оплаты</a></li>
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Доставка</a></li>
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Возврат товаров</a></li>
                  <li><a href="#" className="text-blue-400 hover:text-blue-600">Сервисные центры</a></li>
               </ul>
            </div>
         </div>
      </footer>
   );
};

export default Footer;
