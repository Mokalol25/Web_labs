import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux'; // 1. Додаємо хук Redux
import './Header.css';

// 2. Прибираємо з дужок { cart, favorites }
export default function Header() {
  // 3. Дістаємо масиви прямо з Redux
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
        
        {/* Використовуємо довжину масивів з Redux */}
        <Link to="/favorites">
          Улюблене <span className="badge">{favorites.length}</span>
        </Link>
      </nav>
      <div className="header-cart">
        {/* Якщо в тебе є кнопка кошика в шапці */}
        Кошик <span className="badge">{cartItems.length}</span>
      </div>
    </header>
  );
}