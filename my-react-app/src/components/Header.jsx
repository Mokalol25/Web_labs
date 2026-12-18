import { Link } from 'react-router-dom';
import './Header.css';

export default function Header({ favoritesCount, cartCount }) {
  return (
    <header className="header">
      <h2>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>3D PrintShop</Link>
      </h2>
      <nav>
        <Link to="/">Головна</Link>
        <Link to="/catalog">Каталог {cartCount > 0 && `(${cartCount})`}</Link>
        <Link to="/favorites">Улюблене {favoritesCount > 0 && `(${favoritesCount})`}</Link>
      </nav>
    </header>
  );
}