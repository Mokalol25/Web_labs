import { Link } from 'react-router-dom';

export default function Success() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 32px' }}>
      <h1 style={{ color: '#2b2d42', fontSize: '48px', marginBottom: '24px' }}>Дякуємо за замовлення!</h1>
      <p style={{ color: '#8d99ae', fontSize: '20px', marginBottom: '40px' }}>
        Ваше замовлення успішно оформлене і вже обробляється менеджерами 3D PrintShop.
      </p>
      <Link 
        to="/" 
        style={{ 
          background: '#2b2d42', 
          color: 'white', 
          padding: '16px 32px', 
          textDecoration: 'none', 
          borderRadius: '8px',
          fontWeight: 'bold',
          fontSize: '18px'
        }}
      >
        Повернутися на головну
      </Link>
    </div>
  );
}