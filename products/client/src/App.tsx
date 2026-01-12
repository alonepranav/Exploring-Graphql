import { BrowserRouter, Routes, Route } from 'react-router-dom';


import Navbar from './components/Navbar';
import { Footer } from './components/Footer';
import Products from './app/Products';
import AddProducts from './app/AddProducts';
import EditProduct from './app/EditProduct';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/add-products" element={<AddProducts />} />
        <Route path="/edit/:productId" element={<EditProduct />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}