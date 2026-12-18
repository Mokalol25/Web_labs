import PrinterCard from './PrinterCard';
import './Cart.css';

export default function Cart({ printers, cart, favorites, toggleFavorite, toggleCart }) {
  const cartPrinters = printers.filter(printer => cart.includes(printer.id));
  const totalSum = cartPrinters.reduce((sum, printer) => sum + printer.price, 0);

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
                name={printer.name} 
                image={printer.image}
                price={printer.price}
                isFavorite={favorites.includes(printer.id)}
                onToggle={() => toggleFavorite(printer.id)}
                onCart={() => toggleCart(printer.id)}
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