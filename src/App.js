import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

//import components
import Header from "./components/Header";
import Footer from "./components/Footer";
import RegionsPage from "./components/regions-page/RegionsPage";
import NewsPage from "./components/news-page/NewsPage";
import ContactPage from "./components/contact-page/ContactPage";
import HomePage from "./components/home-page/HomePage";
import TravelPage from "./components/travel-page/TravelPage";

const basename = "/";

function App() {
  return (
    <BrowserRouter basename={basename}>
      <div id="wrapper">
        <Header/>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/regions" element={<RegionsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/travel-guides" element={<TravelPage />}/>
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer/>
      </div>
    </BrowserRouter>
  );
}

export default App;