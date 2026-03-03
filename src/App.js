import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import MainPage from './pages/MainPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import SignupSuccess from './pages/SignupSuccess';
import ProductPage from './pages/ProductPage';
import BoardPage from './pages/BoardPage';
import BoardWrite from './pages/BoardWrite';
import BoardDetail from './pages/BoardDetail';
import FaqPage from './pages/FaqPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signup-success" element={<SignupSuccess />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/products/:category" element={<ProductPage />} />
          <Route path="/board/:type" element={<BoardPage />} />
          <Route path="/board/:type/write" element={<BoardWrite />} />
          <Route path="/board/:type/:id" element={<BoardDetail />} />
          <Route path="/faq" element={<FaqPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;