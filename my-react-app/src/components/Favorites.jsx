import PrinterCard from './PrinterCard';
import './Favorites.css';

export default function Favorites({ printers }) {
  return (
    <section id="favorites" className="shop favorites-section">
      <h2>Улюблені принтери</h2>

      {printers.length === 0 ? (
        <p>Ви ще не додали жодного принтера до улюблених.</p>
      ) : (
        <div className="grid">
          {printers.map(printer => (
            <PrinterCard
              key={printer.id}
              name={printer.name}
              image={printer.image}
              price={printer.price}
              type={printer.type}
              brand={printer.brand}
            />
          ))}
        </div>
      )}
    </section>
  );
}