import PrinterCard from './PrinterCard';
import CartSidebar from './CartSidebar';
import './Favorites.css';

export default function Favorites({ printers, favorites, cart, toggleFavorite, addToCart, updateQuantity }) {
  const favoritePrinters = printers.filter(printer => favorites.includes(printer.id));

  return (
    <section id="favorites" className="shop favorites-section">
      <h2>Улюблені принтери</h2>

      <div className="page-layout">
        <div className="page-main">
          {favoritePrinters.length === 0 ? (
            <p>Ви ще не додали жодного принтера до улюблених.</p>
          ) : (
            <div className="grid">
              {favoritePrinters.map(printer => (
                <PrinterCard 
                  key={printer.id} 
                  id={printer.id}
                  name={printer.name} 
                  image={printer.image}
                  price={printer.price}
                  type={printer.type}
                  brand={printer.brand}
                  isFavorite={true}
                  onToggle={() => toggleFavorite(printer.id)}
                  onCart={() => addToCart(printer.id)}
                  inCart={!!cart[printer.id]}
                />
              ))}
            </div>
          )}
        </div>

        <CartSidebar cart={cart} allPrinters={printers} updateQuantity={updateQuantity} />
      </div>
    </section>
  );
}