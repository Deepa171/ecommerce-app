import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [ setDark] = useState(false);

  const toggleTheme = () => {
    setDark(prev => !prev);
    document.body.classList.toggle("dark-theme");
  };

  return (
    <BrowserRouter>
      <Navbar onSearch={setSearchQuery} onToggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<ProductList searchQuery={searchQuery} />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
