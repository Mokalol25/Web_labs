import PrimaryButton from './PrimaryButton';
import './PrinterCard.css';

export default function PrinterCard({ name, image, price, type, brand }) {
  return (
    <div className="card">
      <div className="card-clickable-area">
        <img src={image} alt={name} className="card-image" />
        <span className="card-badge">{brand} • {type}</span>
        <h3>{name}</h3>
        <span className="card-price">{price} ₴</span>
      </div>

      <PrimaryButton className="details-btn" style={{ marginTop: '0px' }}>
        Переглянути більше
      </PrimaryButton>
    </div>
  );
}