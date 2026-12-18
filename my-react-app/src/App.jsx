import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PrinterCatalog from './components/PrinterCatalog';
import Favorites from './components/Favorites';
import ItemPage from './components/ItemPage';
import Footer from './components/Footer';
import './App.css';

const initialPrinters = [
  { 
    id: 1, 
    name: "Elegoo Neptune 4", 
    brand: "Elegoo",
    type: "FDM",
    buildVolume: "225x225x265 мм",
    price: 11500, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXGEz0dMcS7h-QqP5W0TsQH9_IZ0n7u2-v52yfDZpAqA&s=10",
    description: "Швидкісний FDM 3D-принтер із попередньо встановленою прошивкою Klipper. Максимальна швидкість друку до 500 мм/с, директ-екструдер та ефективне охолодження моделі."
  },
  { 
    id: 2, 
    name: "Creality Ender 3 V3", 
    brand: "Creality",
    type: "FDM",
    buildVolume: "220x220x250 мм",
    price: 9800, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpzKdpcyR7SDr74i0lCfRir2b3kILxjXhesHlBubc52g&s=10",
    description: "Надійний базовий принтер з кінематикою CoreXZ, автоматичним калібруванням столу та стабільною конструкцією для щоденного друку PLA та PETG."
  },
  { 
    id: 3, 
    name: "Bambu Lab A1 Mini", 
    brand: "Bambu Lab",
    type: "FDM",
    buildVolume: "180x180x180 мм",
    price: 14200, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtIV0OTkdAhuA0IfUSAYY537TRtcj0tFthpwX1Yv2KMA&s=10",
    description: "Компактний та повністю автоматизований принтер з активною компенсацією вібрацій, контролем потоку пластику та підтримкою багатоколірного друку AMS lite."
  },
  { 
    id: 4, 
    name: "Prusa MK4", 
    brand: "Prusa",
    type: "FDM",
    buildVolume: "250x210x220 мм",
    price: 38000, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFYXnunm48DOf6yz3cbCKsuNO6E3YpDEpkbPgIJMwIwA&s=10",
    description: "Професійний європейський 3D-принтер на базі екструдера Nextruder. Забезпечує бездоганний перший шар завдяки тензодатчику та високу точність деталей."
  },
  { 
    id: 5, 
    name: "Elegoo Mars 4 Ultra", 
    brand: "Elegoo",
    type: "SLA",
    buildVolume: "153x77x165 мм",
    price: 13600, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiKI_IpY3zNKojgN7x9b76WSKmumw1a-pzGoPrHSGygQ&s",
    description: "Фотополімерний 3D-принтер з 9K монохромним дисплеєм для надзвичайно деталізованих мініатюр та ювелірних моделей. Підтримує передачу файлів по Wi-Fi."
  }
];

export default function App() {
  const [printers] = useState(initialPrinters);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState({});
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id)); 
    } else {
      setFavorites([...favorites, id]); 
    }
  };

  const addToCart = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }
      return { ...prev, [id]: next };
    });
  };

  const filteredPrinters = printers.filter(printer => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      printer.name.toLowerCase().includes(query) ||
      printer.brand.toLowerCase().includes(query) ||
      printer.type.toLowerCase().includes(query) ||
      printer.description.toLowerCase().includes(query);

    const matchesType = selectedType === "all" || printer.type === selectedType;
    const matchesBrand = selectedBrand === "all" || printer.brand === selectedBrand;

    return matchesSearch && matchesType && matchesBrand;
  });

  const totalCartItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <Router>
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

            <Route path="/item/:id" element={
              <ItemPage 
                printers={printers}
                favorites={favorites}
                cart={cart}
                toggleFavorite={toggleFavorite}
                addToCart={addToCart}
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
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

