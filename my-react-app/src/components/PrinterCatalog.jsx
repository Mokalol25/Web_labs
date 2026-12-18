import PrinterCard from './PrinterCard';
import Select from './Select';
import CartSidebar from './CartSidebar';
import Loader from './Loader';
import './PrinterCatalog.css';

export default function PrinterCatalog({
  printers,
  allPrinters,
  isLoading,
  error,
  favorites,
  cart,
  toggleFavorite,
  addToCart,
  updateQuantity,
  searchQuery,
  setSearchQuery,
  selectedType,
  setSelectedType,
  selectedBrand,
  setSelectedBrand
}) {
  const typeOptions = [
    { value: 'FDM', label: 'FDM (Пластик)' },
    { value: 'SLA', label: 'SLA (Фотополімер)' }
  ];

  const brandOptions = [
    { value: 'Elegoo', label: 'Elegoo' },
    { value: 'Creality', label: 'Creality' },
    { value: 'Bambu Lab', label: 'Bambu Lab' },
    { value: 'Prusa', label: 'Prusa' }
  ];

  return (
    <section id="catalog" className="shop">
      <h2>Асортимент 3D-принтерів</h2>

      <div className="page-layout">
        <div className="page-main">
          <div className="filters-bar">
            <input
              type="text"
              className="search-input"
              placeholder="Пошук за назвою, описом або брендом..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Select
              value={selectedType}
              onChange={setSelectedType}
              options={typeOptions}
              defaultLabel="Всі технології"
            />
            <Select
              value={selectedBrand}
              onChange={setSelectedBrand}
              options={brandOptions}
              defaultLabel="Всі бренди"
            />
          </div>

          {isLoading ? (
            <Loader />
          ) : error ? (
            <p className="error-text">{error}</p>
          ) : printers.length === 0 ? (
            <p>За вашим запитом нічого не знайдено.</p>
          ) : (
            <div className="grid">
              {printers.map(printer => (
                <PrinterCard
                  key={printer.id}
                  id={printer.id}
                  name={printer.name}
                  image={printer.image}
                  price={printer.price}
                  type={printer.type}
                  brand={printer.brand}
                  isFavorite={favorites.includes(printer.id)}
                  onToggle={() => toggleFavorite(printer.id)}
                  onCart={() => addToCart(printer.id)}
                  inCart={!!cart[printer.id]}
                />
              ))}
            </div>
          )}
        </div>

        <CartSidebar
          cart={cart}
          allPrinters={allPrinters}
          updateQuantity={updateQuantity}
        />
      </div>
    </section>
  );
}