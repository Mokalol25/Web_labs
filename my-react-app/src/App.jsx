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
import './App.css';

export default function App() {
  const [printers, setPrinters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [cart, setCart] = useState({});
  const [favorites, setFavorites] = useState([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getPrinters(selectedType, selectedBrand);
        setPrinters(data);
      } catch (err) {
        console.error('Помилка API:', err);
        setError('Не вдалося завантажити товари. Перевірте, чи запущено бекенд-сервер.');
        setPrinters([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [selectedType, selectedBrand]);

  const filteredPrinters = printers.filter(printer =>
    printer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    printer.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const addToCart = (id) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => {
      const nextQty = (prev[id] || 0) + delta;
      if (nextQty <= 0) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const totalCartItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="app-container">
      <Header favoritesCount={favorites.length} cartCount={totalCartItems} />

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
              allPrinters={printers}
              isLoading={isLoading}
              error={error}
              favorites={favorites}
              cart={cart}
              toggleFavorite={toggleFavorite}
              addToCart={addToCart}
              updateQuantity={updateQuantity}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedType={selectedType}
              setSelectedType={setSelectedType}
              selectedBrand={selectedBrand}
              setSelectedBrand={setSelectedBrand}
            />
          } />

          <Route path="/favorites" element={
            <Favorites
              printers={printers}
              favorites={favorites}
              cart={cart}
              toggleFavorite={toggleFavorite}
              addToCart={addToCart}
              updateQuantity={updateQuantity}
            />
          } />

          <Route path="/item/:id" element={
            <ItemPage
              printers={printers}
              favorites={favorites}
              cart={cart}
              toggleFavorite={toggleFavorite}
              addToCart={addToCart}
            />
          } />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}