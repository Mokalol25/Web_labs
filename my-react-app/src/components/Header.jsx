import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

export default function Header() {
  const cartItems = useSelector(state => state.cartItems);
  const favorites = useSelector(state => state.favorites);

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">3D PrintShop</Link>
      </div>
      <nav className="nav-links">
        <Link to="/">Головна</Link>
        <Link to="/catalog">Каталог</Link>
        
        <Link to="/favorites">
          Улюблене <span className="badge">{favorites.length}</span>
        </Link>
      </nav>
      <div className="header-cart">
        Кошик <span className="badge">{cartItems.length}</span>
      </div>
    </header>
  );
}