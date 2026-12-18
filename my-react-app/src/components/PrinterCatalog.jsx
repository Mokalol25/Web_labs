import PrinterCard from './PrinterCard';
import CartSidebar from './CartSidebar';
import Select from './Select';
import Loader from './Loader';
import './PrinterCatalog.css';

export default function PrinterCatalog({ 
  printers, isLoading, error, searchQuery, setSearchQuery, selectedType, setSelectedType, 
  selectedBrand, setSelectedBrand, toggleFavorite, favorites, addToCart, cart, removeFromCart 
}) {

  const typeOptions = [
    { value: 'FDM', label: 'FDM' },
    { value: 'SLA', label: 'SLA' },
    { value: 'SLS', label: 'SLS' }
  ];

  const brandOptions = [
    { value: 'Elegoo', label: 'Elegoo' },
    { value: 'Creality', label: 'Creality' },
    { value: 'Bambu Lab', label: 'Bambu Lab' },
    { value: 'Prusa', label: 'Prusa' }
  ];

  return (
    <section className="shop">
      <h2>Асортимент 3D-принтерів</h2>
      
      <div className="page-layout">
        <div className="page-main">
          <div className="filters-bar">
            <input 
              type="text" 
              className="search-input"
              placeholder="Пошук за назвою або описом..." 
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
            <div style={{ color: '#ef233c', fontWeight: 'bold', marginTop: '32px' }}>
              {error}
            </div>
          ) : printers.length === 0 ? (
            <p>За вашим запитом нічого не знайдено.</p>
          ) : (
            <div className="grid">
              {printers.map(printer => (
                <PrinterCard 
                  key={printer.id} 
                  printer={printer} 
                />
              ))}             
            </div>  
          )}
        </div>

        <div className="sidebar-wrapper">
          <CartSidebar 
            cart={cart} 
            printers={printers} 
            removeFromCart={removeFromCart} 
            addToCart={addToCart}
          />
        </div>
      </div>
    </section>
  );
}