import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, toggleFavorite } from '../redux/actions';
import PrimaryButton from './PrimaryButton';
import './PrinterCard.css';

export default function PrinterCard({ printer }) {
  const navigate = useNavigate();
  const dispatch = useDispatch(); 

  const favorites = useSelector(state => state.favorites);
  const isFavorite = favorites.some(item => item.id === printer.id);

  const { id, name, image, price, type, brand } = printer;

  const handleLike = (e) => {
    e.stopPropagation();
    dispatch(toggleFavorite(printer)); 
  };

  const handleCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(printer)); 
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
        <span className="card-price">{price} ₴</span>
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
          style={{ backgroundColor: '#ef233c', marginTop: '0px' }}
        >
          В кошик
        </PrimaryButton>
      </div>
    </div>
  );
}