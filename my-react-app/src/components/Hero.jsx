import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <h1>Магазин 3D-принтерів</h1>
      <p>Професійне та домашнє обладнання для втілення ваших ідей у пластику.</p>
      <Link to="/catalog" className="btn">Перейти до каталогу</Link>
    </section>
  );
}