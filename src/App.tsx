import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/comman/Navbar"
import Footer from "./components/comman/Footer"
import Home from "./pages/home/Home"
import About from "./pages/about/About"
import Contact from "./pages/contact/Contact"
import BrandPage from "./pages/brands/Brand"
import Category from "./pages/category/Category"
import ScrollToTop from "./components/comman/ScrollToTop"
function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/categories" element={<Category />} />
          <Route path="/brands" element={<BrandPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}
export default App