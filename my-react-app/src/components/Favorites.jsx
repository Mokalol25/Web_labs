import { useSelector } from 'react-redux';
import PrinterCard from './PrinterCard';
import CartSidebar from './CartSidebar';
import './Favorites.css'; 

export default function Favorites() {
  const favorites = useSelector(state => state.favorites);

  return (
    <div className="favorites-page-layout">
      
      <div className="favorites-content">
        <h2>Ваші улюблені товари</h2>
        {favorites.length === 0 ? (
          <p className="favorites-empty">Список порожній.</p>
        ) : (
          <div className="grid">
            {favorites.map(printer => (
              <PrinterCard key={printer.id} printer={printer} />
            ))}
          </div>
        )}
      </div>
      <CartSidebar />
      
    </div>
  );
}