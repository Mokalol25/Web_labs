import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PrinterCatalog from './components/PrinterCatalog';
import Favorites from './components/Favorites';
import Footer from './components/Footer';
import { initialPrinters } from './data/printers';
import './App.css';

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <About />
            </>
          } />
          <Route path="/catalog" element={
            <PrinterCatalog printers={initialPrinters} />
          } />
          <Route path="/favorites" element={
            <Favorites printers={initialPrinters.slice(0, 2)} />
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}