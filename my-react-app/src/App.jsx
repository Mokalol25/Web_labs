import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Hero />
        <About />
      </main>
      <Footer />
    </div>
  );
}