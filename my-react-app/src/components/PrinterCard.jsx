import { useNavigate } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';
import './PrinterCard.css';

export default function PrinterCard({ id, name, image, price, type, brand, isFavorite, onToggle, onCart, inCart }) {
  const navigate = useNavigate();

  const handleLike = (e) => {
    e.stopPropagation();
    onToggle();
  };

  const handleCart = (e) => {
    e.stopPropagation();
    onCart();
  };

  const goToDetails = () => {
    navigate(`/item/${id}`);
  };

  return (
    <div className="card">
      <div className="card-clickable-area" onClick={goToDetails} title="Відкрити деталі принтера">
        <img src={image} alt={name} className="card-image" />
        <span className="card-badge">{brand} • {type}</span>
        <h3>{name}</h3>
        <span className="card-price">
          {price} ₴
        </span>
      </div>
      
      <button className="details-btn" onClick={goToDetails}>
        Переглянути більше
      </button>

      <div className="card-actions">
        <button className="like-btn" onClick={handleLike}>
          {isFavorite ? '❤️' : '🤍'}
        </button>
        <PrimaryButton 
          className="buy-btn" 
          onClick={handleCart}
          style={{ backgroundColor: inCart ? '#2b2d42' : '#ef233c', marginTop: '0px' }}
        >
          {inCart ? 'Додати ще' : 'В кошик'}
        </PrimaryButton>
      </div>
    </div>
  );
}
