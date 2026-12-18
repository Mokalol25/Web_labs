import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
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

import './App.css';

export default function App() {
  const [printers, setPrinters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [cart, setCart] = useState({});
  const [favorites, setFavorites] = useState([]);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");

  useEffect(() => {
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
  }, [selectedType, selectedBrand]);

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
      <Header/>
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <About />
            </>
          } />
          
          <Route path="/catalog" element={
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
          } />

          <Route path="/favorites" element={
            <Favorites /> 
          } />

          <Route path="/item/:id" element={
            <ItemPage 
              printers={printers}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
              favorites={favorites}
              cart={cart}
            />
          } />

          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />
          
        </Routes>
      </main>

      <Footer />
    </div>
  );
}