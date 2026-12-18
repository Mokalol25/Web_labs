import { Link } from 'react-router-dom';
import './Header.css';

export default function Header({ favoritesCount, cartCount }) {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/">3D PrintShop</Link>
      </div>
      <nav className="nav-links">
        <Link to="/">Головна</Link>
        <Link to="/catalog">Каталог</Link>
        <Link to="/favorites">
          Улюблене <span className="badge">{favoritesCount}</span>
        </Link>
      </nav>
      <div className="header-cart">
        Кошик <span className="badge">{cartCount}</span>
      </div>
    </header>
  );
}