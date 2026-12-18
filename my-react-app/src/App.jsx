import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PrinterCatalog from './components/PrinterCatalog';
import ItemPage from './components/ItemPage';
import Favorites from './components/Favorites';
import Footer from './components/Footer';
import { getPrinters } from './api';

import Checkout from './components/Checkout';
import Success from './components/Success';

import Login from './components/Login';
import Register from './components/Register';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';

import './App.css';

export default function App() {
  const navigate = useNavigate();

  const [userEmail, setUserEmail] = useState(() => localStorage.getItem('userEmail'));

  const [printers, setPrinters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [cart, setCart] = useState({});
  const [favorites, setFavorites] = useState([]);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");

  useEffect(() => {
    if (!userEmail) return;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getPrinters(selectedType, selectedBrand);
        setPrinters(data);
      } catch (err) {
        console.error("Помилка API:", err);
        setError("Не вдалося завантажити товари. Перевірте, чи запущено бекенд-сервер.");
        setPrinters([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [selectedType, selectedBrand, userEmail]);

  const handleAuthSuccess = (email) => {
    setUserEmail(email);
  };

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    setUserEmail(null);
    navigate('/login');
  };

  const filteredPrinters = printers.filter(printer => {
    return printer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           printer.description.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };
  const favoritePrinters = printers.filter(p => favorites.includes(p.id));

  const addToCart = (id) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };
  const removeFromCart = (id) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) {
        newCart[id] -= 1;
      } else {
        delete newCart[id];
      }
      return newCart;
    });
  };
  const totalCartItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="app-container">
      {userEmail && <Header userEmail={userEmail} onLogout={handleLogout} />}
      
      <main className="main-content">
        <Routes>
          <Route path="/login" element={
            <PublicRoute>
              <Login onAuthSuccess={handleAuthSuccess} />
            </PublicRoute>
          } />

          <Route path="/register" element={
            <PublicRoute>
              <Register onAuthSuccess={handleAuthSuccess} />
            </PublicRoute>
          } />

          <Route path="/" element={
            <ProtectedRoute>
              <>
                <Hero />
                <About />
              </>
            </ProtectedRoute>
          } />
          
          <Route path="/catalog" element={
            <ProtectedRoute>
              <PrinterCatalog 
                printers={filteredPrinters}
                isLoading={isLoading}
                error={error}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                selectedBrand={selectedBrand}
                setSelectedBrand={setSelectedBrand}
              />
            </ProtectedRoute>
          } />

          <Route path="/favorites" element={
            <ProtectedRoute>
              <Favorites />
            </ProtectedRoute>
          } />

          <Route path="/item/:id" element={
            <ProtectedRoute>
              <ItemPage 
                printers={printers}
                addToCart={addToCart}
                toggleFavorite={toggleFavorite}
                favorites={favorites}
                cart={cart}
              />
            </ProtectedRoute>
          } />

          <Route path="/checkout" element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          } />

          <Route path="/success" element={
            <ProtectedRoute>
              <Success />
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {userEmail && <Footer />}
    </div>
  );
}