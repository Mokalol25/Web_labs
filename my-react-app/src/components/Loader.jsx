import './Loader.css';

export default function Loader() {
  return (
    <div className="loader-container">
      <span className="loader"></span>
      <p>Завантаження товарів...</p>
    </div>
  );
}