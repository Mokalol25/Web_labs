import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <h2>
        <a href="#hero" style={{ color: 'white', textDecoration: 'none' }}>3D PrintShop</a>
      </h2>
      <nav>
        <a href="#hero">Головна</a>
        <a href="#about">Про нас</a>
      </nav>
    </header>
  );
}