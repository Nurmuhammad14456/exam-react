import React, { useState, useEffect } from "react";
import { Routes } from "react-router"
import {
   FaBars,
   FaShoppingCart,
   FaUser,
   FaBalanceScale,
   FaTruck,
   FaHeart,
   FaSearch,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { GoChevronDown } from "react-icons/go";
import { Link } from "react-router-dom";
import { Badge } from "antd";
import Like from "../../pages/like";


const Logo = ({ suffix = "1", width = 159, height = 41 }) => (
   <svg
      width={width}
      height={height}
      viewBox="0 0 159 41"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
   >
      <g clipPath={`url(#clip0_${suffix})`}>
         <g clipPath={`url(#clip1_${suffix})`}>
            <g clipPath={`url(#clip2_${suffix})`}>
               <path
                  d="M104.524 20.7595C104.524 21.6974 104.689 22.5711 105.029 23.3898C105.369 24.2084 105.837 24.9165 106.434 25.5237C107.022 26.1306 107.729 26.6088 108.547 26.9583C109.355 27.3078 110.228 27.4826 111.164 27.4826C112.111 27.4826 112.965 27.3078 113.718 26.949C114.462 26.5905 115.105 26.103 115.619 25.4867C116.143 24.8704 116.547 24.1531 116.832 23.3254C117.116 22.4977 117.254 21.6146 117.254 20.6766V10.486C117.254 10.0629 117.337 9.66735 117.502 9.30881C117.667 8.95002 117.897 8.63723 118.182 8.37072C118.467 8.10395 118.797 7.8925 119.165 7.73611C119.532 7.57971 119.918 7.50604 120.331 7.50604C120.754 7.50604 121.139 7.57971 121.488 7.73611C121.838 7.8925 122.15 8.10395 122.416 8.37072C122.683 8.63723 122.894 8.95002 123.041 9.30881C123.188 9.66735 123.261 10.0629 123.261 10.486V20.6122C123.261 22.378 122.967 24.0427 122.37 25.6064C121.773 27.1698 120.937 28.531 119.872 29.6992C118.806 30.8671 117.53 31.7961 116.042 32.4768C114.554 33.1574 112.928 33.4976 111.164 33.4976C109.401 33.4976 107.757 33.1574 106.223 32.4861C104.689 31.8145 103.348 30.9041 102.209 29.7452C101.07 28.5864 100.17 27.2344 99.5085 25.6891C98.8472 24.1441 98.5166 22.4977 98.5166 20.7502V10.486C98.5166 10.0629 98.5993 9.66735 98.7555 9.30881C98.9116 8.95002 99.1228 8.63723 99.389 8.37072C99.6555 8.10395 99.9771 7.8925 100.344 7.73611C100.712 7.57971 101.097 7.50604 101.511 7.50604C101.915 7.50604 102.301 7.57971 102.668 7.73611C103.036 7.8925 103.357 8.10395 103.642 8.37072C103.917 8.63723 104.129 8.95002 104.285 9.30881C104.441 9.66735 104.524 10.0629 104.524 10.486V20.7595Z"
                  fill="#011C47"
               />
               <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M95.0825 27.4655C96.7506 27.4655 98.1026 28.8177 98.1026 30.4856C98.1026 32.1536 96.7506 33.5059 95.0825 33.5059C93.4147 33.5059 92.0625 32.1536 92.0625 30.4856C92.0625 28.8177 93.4147 27.4655 95.0825 27.4655Z"
                  fill="#6682A9"
               />
               <path
                  d="M130.68 7.51355H144.219C144.715 7.5195 145.102 7.59808 145.556 7.78756C146.656 8.27638 147.324 9.27108 147.324 10.3793C147.322 10.9462 147.138 11.5006 146.791 11.9693L131.811 32.2565C130.852 33.5555 128.911 33.897 127.498 33.015C126.085 32.133 125.713 30.3483 126.673 29.0493L138.051 13.6392H130.838C128.971 13.6392 127.443 12.2658 127.443 10.5871C127.443 9.92741 127.679 9.31503 128.079 8.81432C128.634 8.03287 129.594 7.51355 130.68 7.51355ZM138.987 27.3924H145.676C147.384 27.3924 148.781 28.766 148.781 30.4447C148.781 32.1234 147.384 33.4971 145.676 33.4971H138.987C137.279 33.4971 135.882 32.1234 135.882 30.4447C135.882 28.766 137.279 27.3924 138.987 27.3924Z"
                  fill="#011C47"
               />
               <path
                  d="M89.1301 30.5494C89.1301 30.9715 89.0474 31.357 88.8915 31.715C88.7356 32.0727 88.534 32.3847 88.2773 32.651C88.0116 32.9173 87.7089 33.1282 87.3514 33.275C86.9846 33.4221 86.6087 33.4955 86.2052 33.4955C85.7926 33.4955 85.4077 33.4221 85.0226 33.275C84.6467 33.1282 84.3256 32.9263 84.0416 32.6603C83.7665 32.3941 83.5465 32.082 83.3814 31.724C83.2164 31.3663 83.134 30.9715 83.134 30.5494V20.3253C83.134 20.1784 83.1523 20.0683 83.1888 19.9949C83.1523 19.0956 82.9688 18.2511 82.6387 17.4619C82.3088 16.6817 81.8596 15.9933 81.2911 15.406C80.7227 14.8187 80.0625 14.3506 79.3015 14.0109C78.5404 13.6712 77.697 13.5061 76.7803 13.5061C75.8451 13.5061 74.9832 13.6712 74.1948 14.0109C73.4061 14.3506 72.7369 14.8278 72.1778 15.4334C71.6184 16.0394 71.1784 16.7458 70.8573 17.5627C70.5365 18.3795 70.3716 19.2515 70.3716 20.1875V30.5494C70.3716 30.9715 70.2982 31.3663 70.1514 31.724C70.0048 32.082 69.7939 32.3941 69.5281 32.6603C69.2621 32.9263 68.9504 33.1282 68.6019 33.275C68.2537 33.4221 67.8686 33.4955 67.4467 33.4955C67.0341 33.4955 66.6492 33.4221 66.2824 33.275C65.9156 33.1282 65.5858 32.9173 65.3014 32.651C65.0171 32.3847 64.7881 32.0727 64.6229 31.715C64.4579 31.357 64.3755 30.9715 64.3755 30.5494V20.1691C64.3755 18.4072 64.6963 16.7551 65.3288 15.2225C65.9616 13.6896 66.8325 12.3498 67.942 11.2026C69.0512 10.0554 70.3623 9.15579 71.8751 8.49507C73.3971 7.83434 75.0199 7.50398 76.771 7.50398C78.5314 7.50398 80.1633 7.83434 81.667 8.49507C83.1704 9.15579 84.4725 10.0554 85.5819 11.2026C86.6821 12.3498 87.544 13.6896 88.1765 15.2225C88.8091 16.7551 89.1301 18.4072 89.1301 20.1691V30.5494Z"
                  fill="#011C47"
               />
               <path
                  d="M14.7954 7.49416H28.4424C28.9426 7.5001 29.3326 7.57868 29.7899 7.76816C30.8981 8.25647 31.572 9.2504 31.572 10.3581C31.5702 10.9242 31.3849 11.4787 31.0349 11.9468L15.9354 32.2203C14.9686 33.5185 13.0121 33.8597 11.588 32.9783C10.1637 32.097 9.78936 30.3137 10.7564 29.0155L22.2141 13.6312H14.8963C13.0074 13.6312 11.4618 12.2534 11.4618 10.5695C11.4618 9.5606 12.0171 8.66179 12.8683 8.10318C13.4003 7.72215 14.0701 7.49416 14.7954 7.49416ZM23.079 27.3145H29.8447C31.5723 27.3145 32.9857 28.7029 32.9857 30.4C32.9857 32.097 31.5723 33.4857 29.8447 33.4857H23.079C21.3515 33.4857 19.9383 32.097 19.9383 30.4C19.9383 28.7029 21.3515 27.3145 23.079 27.3145Z"
                  fill="#011C47"
               />
               <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M47.4094 7.50993C47.7136 7.49675 49.6301 7.50192 50.5393 7.75421C51.868 8.01633 52.897 9.16846 52.9591 10.5941C53.0317 12.2642 51.7496 13.6764 50.0952 13.7485C49.9719 13.754 49.8501 13.7516 49.7299 13.7423C49.7304 13.762 47.9246 13.5712 47.6738 13.5823C43.8568 13.7485 40.8973 16.9795 41.0635 20.7988C41.23 24.6179 44.4591 27.579 48.2759 27.4128C52.0928 27.2463 55.0524 24.0153 54.8859 20.196C54.8746 19.9308 54.6135 18.3506 54.0701 17.2034C53.8923 16.7815 53.7134 16.3276 53.6824 15.8522C53.5311 13.5229 55.3639 12.5527 56.5587 12.5385C57.7537 12.5243 58.6083 13.1305 59.184 13.921C60.8024 16.4796 60.9389 19.641 60.9547 19.9316C61.3453 27.1799 55.709 33.1724 48.5403 33.4849C41.3719 33.7974 35.3072 28.2361 34.995 21.0633C34.6827 13.8905 40.2407 7.82246 47.4094 7.50993Z"
                  fill="#011C47"
               />
            </g>
         </g>
      </g>
      <defs>
         <clipPath id={`clip0_${suffix}`}>
            <rect width="139" height="26" fill="white" transform="translate(10 7.5)" />
         </clipPath>
         <clipPath id={`clip1_${suffix}`}>
            <rect width="139" height="26" fill="white" transform="translate(10 7.5)" />
         </clipPath>
         <clipPath id={`clip2_${suffix}`}>
            <rect
               width="139"
               height="26.0117"
               fill="white"
               transform="translate(10 7.49416)"
            />
         </clipPath>
      </defs>
   </svg>
);

const Header = () => {
   const [sidebarOpen, setSidebarOpen] = useState(false);
   const [profileOpen, setProfileOpen] = useState(false);

   useEffect(() => {
      const onKey = (e) => {
         if (e.key === "Escape") {
            setSidebarOpen(false);
            setProfileOpen(false);
         }
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
   }, []);

   const cartCount = 0;

   return (
      <>
         <header className="bg-white shadow p-[10px] fixed top-0 left-0 w-full z-50">
            <div className="max-w-[1500px] mx-auto px-4">
               <div className="flex justify-between items-center p-2 max-[900px]:hidden">
                  <nav className="flex gap-10 ">
                     <h1 className="flex gap-2 items-center text-[#6682A9] max-[1200px]:hidden">
                        <FaLocationDot /> Город <p className="text-blue-600">Ташкент</p>
                     </h1>

                     <h1 className="text-blue-500 flex items-center gap-2 font-bold max-[1200px]:hidden">
                        <svg
                           width="23"
                           height="18"
                           viewBox="0 0 23 18"
                           fill="none"
                           xmlns="http://www.w3.org/2000/svg"
                        >
                           <path
                              opacity="0.4"
                              d="M17.664 12.2812V4.625H17.6127L15.1854 3.0083C14.6281 2.63574 13.9751 2.4375 13.3051 2.4375C12.5974 2.4375 11.9068 2.65967 11.3324 3.06982L7.96156 5.47607C7.22311 6.00244 7.05217 7.02783 7.57866 7.76611C8.10515 8.50439 9.13077 8.67529 9.86922 8.14893L11.8247 6.75439L17.1306 11.6182C17.3358 11.8062 17.4828 12.0352 17.5682 12.2812H17.664Z"
                              fill="#5D78FF"
                           />
                        </svg>
                        Продавайтена Zon.uz
                     </h1>

                     <h1 className="flex items-center gap-2 text-[#6682A9]">
                        <svg
                           width="18"
                           height="18"
                           viewBox="0 0 18 18"
                           fill="none"
                           xmlns="http://www.w3.org/2000/svg"
                        >
                           <path
                              opacity="0.4"
                              d="M6.94238 10.0938H0.379883V14.4688C0.379883 15.6753 1.36084 16.6562 2.56738 16.6562H15.6924C16.8989 16.6562 17.8799 15.6753 17.8799 14.4688V10.0938H11.3174V11.1875C11.3174 11.7925 10.8286 12.2812 10.2236 12.2812H8.03613C7.43115 12.2812 6.94238 11.7925 6.94238 11.1875V10.0938Z"
                              fill="#6682A9"
                           />
                        </svg>
                        Покупать как юрлицо
                     </h1>

                     <h1 className="text-[#6682A9] flex items-center gap-2">
                        Помощь <GoChevronDown />
                     </h1>
                     <h1 className="text-[#6682A9]">Контакты</h1>
                  </nav>

                  <nav>
                     <h1 className="font-bold flex gap-2 items-center">+998-78 555-35-00</h1>
                  </nav>
               </div>
               <hr className="text-[#6682A9] max-[900px]:hidden" />

               <div className="flex items-center justify-between  md:hidden">
                  <button
                     onClick={() => setSidebarOpen(true)}
                     className="text-2xl text-blue-700"
                     aria-label="Open sidebar"
                  >
                     <FaBars />
                  </button>

                  <div className="w-[120px]">
                     <Logo suffix="m" width={120} height={31} />
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                     <Badge count={4}>
                        <Link to={"/cart"}
                           className="flex flex-col items-center relative hover:text-gray-500 transform"
                        >
                           <FaShoppingCart className="text-[24px]" />
                           <span className="absolute -top-1 cart__count -right-2  text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                              {cartCount}
                           </span>
                        </Link>
                     </Badge>

                     <Badge count={8}>
                        <a href="/like" className="flex flex-col items-center relative hover:text-gray-500">
                           <FaHeart className="text-[24px] text-[red]" />
                        </a>
                     </Badge>

                     <button
                        onClick={() => setProfileOpen(true)}
                        className="flex flex-col items-center hover:text-blue-600"
                        aria-haspopup="dialog"
                     >
                        <FaUser className="text-lg" />
                        <span>Войти</span>
                     </button>
                  </div>
               </div>

               <div className="hidden md:flex justify-between items-center py-4 gap-4">
                  <div className="flex items-center gap-5 flex-1">
                     <div className="hidden lg:block w-[150px]">
                        <Link to="/">
                           <Logo suffix="d" width={150} height={41} />
                        </Link>
                     </div>

                     <button
                        onClick={() => setSidebarOpen(true)}
                        className="hidden items-center gap-2 lg:flex border   text-[#000] px-4 py-2 rounded-[10px]"
                     >
                        <FaBars /> Категории
                     </button>

                     <button className="lg:hidden text-2xl text-blue-700">
                        <FaBars />
                     </button>

                     <div className="flex flex-1">
                        <input
                           className="border-2 border-gray-500 py-2 px-3 w-full rounded-l-md focus:outline-none focus:border-black"
                           type="text"
                           placeholder="Поиск...."
                        />
                        <button className="bg-gray-400 text-white px-4 py-2 rounded-r-md">
                           <FaSearch />
                        </button>
                     </div>
                  </div>

                  <div className="flex items-center gap-5 text-xs">

                     <Badge count={2}>
                        <Link to={"/cart"}
                           className="flex flex-col items-center relative hover:text-gray-500 transform"
                        >
                           <FaShoppingCart className="text-[24px]" />
                           <span className="absolute -top-1 cart__count -right-2  text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                              {cartCount}
                           </span>
                        </Link>
                     </Badge>

                     <Badge count={1}>
                        <Link to={"/like"} className="flex flex-col items-center relative hover:text-gray-500">
                           <FaHeart className="text-[24px] text-[red]" />
                        </Link>
                     </Badge>

                     <div className="flex  cursor-pointer gap-2 hover:text-gray-500 max-[440px]:hidden">
                        <div className="rounded-full">
                           <h1><svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path opacity="0.4" d="M0.953125 11.4492L4.14453 12.2461C4.46484 12.3242 4.80078 12.2305 5.03516 12L5.61328 11.4219C6.06641 10.9688 6.82812 11.0938 7.11328 11.6641L7.47656 12.3867C7.66406 12.7617 8.04687 13 8.46875 13C9.0625 13 9.48828 12.4297 9.31641 11.8594L9.08203 11.082C8.90234 10.4805 9.35156 9.875 9.98047 9.875H10.0703C10.5938 9.875 11.082 9.61328 11.3711 9.17969L11.7891 8.55078C12.0078 8.21875 11.9961 7.78516 11.7578 7.46875L11.1289 6.62891C10.7266 6.09375 11 5.32031 11.6523 5.15625L12.3398 4.98438C12.6211 4.91406 12.8516 4.71875 12.9688 4.45703L14.4414 1.14062C18.2227 2.57031 20.9102 6.22266 20.9102 10.5C20.9102 11.4844 20.7695 12.4375 20.5039 13.3359C20.4922 13.3242 20.4766 13.3125 20.4609 13.3047L19.2148 12.4062C18.9844 12.2383 18.6914 12.1875 18.4141 12.2656L17.8867 12.4141C17.625 12.4883 17.3477 12.3789 17.2031 12.1523L17.125 12.0313C16.8906 11.6641 16.4844 11.4414 16.0469 11.4414C15.6094 11.4414 15.2031 11.6641 14.9688 12.0313L14.7305 12.4023C14.6758 12.4883 14.5977 12.5625 14.5078 12.6094L13.0977 13.3945C12.3906 13.7891 12.1016 14.6602 12.4336 15.3984L12.6484 15.8828C12.9844 16.6328 13.8477 16.9961 14.6172 16.707L14.7617 16.6523C15.1289 16.5156 15.543 16.5586 15.8711 16.7734L17.6328 17.9023C15.8594 19.5156 13.5 20.5 10.9102 20.5C5.70703 20.5 1.43359 16.5273 0.953125 11.4492ZM7.30859 13.6445C6.97266 13.5625 6.63281 13.7656 6.55078 14.0977C6.46875 14.4297 6.67188 14.7734 7.00391 14.8555L8.25391 15.168C8.58984 15.25 8.92969 15.0469 9.01172 14.7148C9.09375 14.3828 8.89062 14.0391 8.55859 13.957L7.30859 13.6445ZM10.5977 14.0742C10.9336 14.1562 11.2734 13.9531 11.3555 13.6211L11.668 12.3711C11.75 12.0352 11.5469 11.6953 11.2148 11.6133C10.8828 11.5312 10.5391 11.7344 10.457 12.0664L10.1445 13.3164C10.0625 13.6523 10.2656 13.9922 10.5977 14.0742ZM14.5937 5.78125C14.75 5.47266 14.6211 5.09766 14.3125 4.94141C14.0039 4.78516 13.6289 4.91406 13.4727 5.22266L12.8477 6.47266C12.6914 6.78125 12.8203 7.15625 13.1289 7.3125C13.4375 7.46875 13.8125 7.33984 13.9687 7.03125L14.5937 5.78125Z" fill="#6682A9" />
                              <path d="M0.953125 11.4492L4.14453 12.2461C4.46484 12.3242 4.80078 12.2305 5.03516 12L5.61328 11.4219C6.06641 10.9688 6.82812 11.0937 7.11328 11.6641L7.47656 12.3867C7.66406 12.7617 8.04688 13 8.46875 13C9.0625 13 9.48828 12.4297 9.31641 11.8594L9.08203 11.082C8.90234 10.4805 9.35156 9.875 9.98047 9.875H10.0703C10.5938 9.875 11.082 9.61328 11.3711 9.17969L11.7891 8.55078C12.0078 8.21875 11.9961 7.78516 11.7578 7.46875L11.1289 6.62891C10.7266 6.09375 11 5.32031 11.6523 5.15625L12.3398 4.98438C12.6211 4.91406 12.8516 4.71875 12.9688 4.45703L14.4414 1.14062C13.3438 0.726562 12.1523 0.5 10.9102 0.5C5.38672 0.5 0.910156 4.97656 0.910156 10.5C0.910156 10.8203 0.925781 11.1367 0.953125 11.4492ZM20.5 13.3359C20.4883 13.3242 20.4727 13.3125 20.457 13.3047L19.2109 12.4062C18.9805 12.2383 18.6875 12.1875 18.4102 12.2656L17.8828 12.4141C17.6211 12.4883 17.3438 12.3789 17.1992 12.1523L17.1211 12.0312C16.8867 11.6641 16.4805 11.4414 16.043 11.4414C15.6055 11.4414 15.1992 11.6641 14.9648 12.0312L14.7266 12.4023C14.6719 12.4883 14.5938 12.5625 14.5039 12.6094L13.0977 13.3945C12.3906 13.7891 12.1016 14.6602 12.4336 15.3984L12.6484 15.8828C12.9844 16.6328 13.8477 16.9961 14.6172 16.707L14.7617 16.6523C15.1289 16.5156 15.543 16.5586 15.8711 16.7734L17.6328 17.9023C18.9688 16.6875 19.9766 15.1133 20.5039 13.3359H20.5ZM6.55469 14.0977C6.47266 14.4336 6.67578 14.7734 7.00781 14.8555L8.25781 15.168C8.59375 15.25 8.93359 15.0469 9.01562 14.7148C9.09766 14.3828 8.89453 14.0391 8.5625 13.957L7.3125 13.6445C6.97656 13.5625 6.63672 13.7656 6.55469 14.0977ZM10.1484 13.3164C10.0664 13.6523 10.2695 13.9922 10.6016 14.0742C10.9336 14.1562 11.2773 13.9531 11.3594 13.6211L11.6719 12.3711C11.7539 12.0352 11.5508 11.6953 11.2188 11.6133C10.8867 11.5312 10.543 11.7344 10.4609 12.0664L10.1484 13.3164ZM14.3164 4.94141C14.0078 4.78516 13.6328 4.91406 13.4766 5.22266L12.8516 6.47266C12.6953 6.78125 12.8242 7.15625 13.1328 7.3125C13.4414 7.46875 13.8164 7.33984 13.9727 7.03125L14.5977 5.78125C14.7539 5.47266 14.625 5.09766 14.3164 4.94141Z" fill="#6682A9" />
                           </svg>
                           </h1>
                        </div>
                        <span className="text-[15px] font-bold">UZ</span>
                     </div>

                     <button className="w-[80px] h-[40px] rounded-[10px] bg-blue-600 text-[16px] text-white">Войти</button>
                  </div>
               </div>
            </div>
         </header >

         <aside
            className={`fixed top-0 left-0 h-full w-60 bg-white shadow-lg transform transition-transform duration-300 z-60 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
               }`}
            aria-hidden={!sidebarOpen}
         >
            <div className="p-4">
               <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Категории</h3>
                  <button onClick={() => setSidebarOpen(false)}>✕</button>
               </div>
               <ul className="space-y-2">
                  <li>
                     <a
                        href="#"
                        className="block py-2 px-2 hover:bg-gray-100 rounded"
                     >
                        Смартфоны
                     </a>
                  </li>
                  <li>
                     <a
                        href="#"
                        className="block py-2 px-2 hover:bg-gray-100 rounded"
                     >
                        Ноутбуки
                     </a>
                  </li>
                  <li>
                     <a
                        href="#"
                        className="block py-2 px-2 hover:bg-gray-100 rounded"
                     >
                        Бытовая техника
                     </a>
                  </li>
               </ul>
            </div>
         </aside>

         {
            sidebarOpen && (
               <div
                  onClick={() => setSidebarOpen(false)}
                  className="fixed inset-0 bg-black/30 z-50"
               />
            )
         }

         {
            profileOpen && (
               <div
                  className="fixed inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm z-60"
                  role="dialog"
                  aria-modal="true"
               >
                  <div className="bg-white p-6 rounded-lg shadow-lg w-80">
                     <h2 className="text-xl font-bold mb-4">Profil</h2>
                     <p>
                        <strong>Username:</strong> <span id="profileUsername">User123</span>
                     </p>
                     <p>
                        <strong>Email:</strong> <span id="profileEmail">user@mail.com</span>
                     </p>
                     <div className="mt-4 flex justify-between">
                        <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                           Logout
                        </button>
                        <button
                           onClick={() => setProfileOpen(false)}
                           className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                        >
                           Yopish
                        </button>
                     </div>
                  </div>
               </div>
            )
         }
      </>
   );
};

export default Header;
