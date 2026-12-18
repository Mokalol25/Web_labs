import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <h2>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>3D PrintShop</Link>
      </h2>
      <nav>
        <Link to="/">Головна</Link>
        <Link to="/catalog">Каталог</Link>
        <Link to="/favorites">Улюблене</Link>
      </nav>
    </header>
  );
}