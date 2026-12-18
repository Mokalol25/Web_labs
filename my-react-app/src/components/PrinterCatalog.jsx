import PrinterCard from './PrinterCard';
import Select from './Select';
import './PrinterCatalog.css';

export default function PrinterCatalog({ printers }) {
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

      <div className="filters-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Пошук за назвою, описом або брендом..."
        />
        <Select value="all" onChange={() => {}} options={typeOptions} defaultLabel="Всі технології" />
        <Select value="all" onChange={() => {}} options={brandOptions} defaultLabel="Всі бренди" />
      </div>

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
    </section>
  );
}