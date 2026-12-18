import { useSelector } from 'react-redux';
import PrinterCard from './PrinterCard';
import './Cart.css';

export default function Cart({ favorites, toggleFavorite }) {
  const cartPrinters = useSelector(state => state.cartItems);
  
  const totalSum = cartPrinters.reduce((sum, printer) => sum + (printer.price * printer.quantity), 0);

  return (
    <section id="cart" className="shop">
      <h2>Кошик</h2>
      {cartPrinters.length === 0 ? (
        <p>Ваш кошик порожній.</p>
      ) : (
        <>
          <div className="grid">
            {cartPrinters.map(printer => (
              <PrinterCard 
                key={printer.id} 
                printer={printer}
                isFavorite={favorites.includes(printer.id)}
                onToggle={() => toggleFavorite(printer.id)}
                inCart={true}
              />
            ))}
          </div>
          <h3 className="cart-total">Разом до сплати: {totalSum} ₴</h3>
          <button className="btn">Оформити замовлення</button>
        </>
      )}
    </section>
  );
}