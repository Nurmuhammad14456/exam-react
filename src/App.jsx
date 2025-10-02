import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // ✅ SHU JOY MUHIM
import Header from "./components/headers";
import Footer from "./components/footer";
import Cards from "./components/cards";
import MySwiper from "./components/swiper";
import Like from "./pages/like";
import Savat from "./pages/savat";

const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <MySwiper />
              <Cards />
            </>
          }
        />
        <Route path="/cart" element={<Savat />} />
        <Route path="/like" element={<Like />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
