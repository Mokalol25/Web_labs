import { useParams, useNavigate } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';
import './ItemPage.css';

export default function ItemPage({ printers, favorites, cart, toggleFavorite, addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const printer = printers.find(p => p.id === Number(id));

  if (!printer) {
    return (
      <section className="shop">
        <h2>Товар не знайдено</h2>
        <PrimaryButton onClick={() => navigate('/catalog')}>Назад до каталогу</PrimaryButton>
      </section>
    );
  }

  const isFavorite = favorites.includes(printer.id);
  const quantityInCart = cart[printer.id] || 0;

  return (
    <section className="shop item-page">
      <div className="item-container">
        <img src={printer.image} alt={printer.name} className="item-image" />
        
        <div className="item-details">
          <div className="item-tags">
            <span className="item-tag">Бренд: {printer.brand}</span>
            <span className="item-tag">Технологія: {printer.type}</span>
            <span className="item-tag">Область друку: {printer.buildVolume}</span>
          </div>

          <h1>{printer.name}</h1>
          <p className="item-description">{printer.description}</p>
          
          <div className="item-price-block">
            <span className="item-price">{printer.price} ₴</span>
            {quantityInCart > 0 && (
              <span className="item-in-cart-badge">У кошику: {quantityInCart} шт.</span>
            )}
          </div>

          <div className="item-actions">
            <PrimaryButton onClick={() => addToCart(printer.id)} style={{ marginTop: '0px' }}>
              {quantityInCart > 0 ? 'Додати ще в кошик' : 'Додати в кошик'}
            </PrimaryButton>

            <button className="like-btn" onClick={() => toggleFavorite(printer.id)}>
              {isFavorite ? '❤️' : '🤍'}
            </button>

            <button className="back-btn" onClick={() => navigate('/catalog')}>
              ← Назад в каталог
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}