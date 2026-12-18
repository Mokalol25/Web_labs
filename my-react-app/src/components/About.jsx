import PrimaryButton from './PrimaryButton';
import './About.css';

export default function About() {
  return (
    <section id="about" className="shop about-section">
      <h2>Про нас</h2>
      <p className="about-text">
        Ми — спеціалізований магазин 3D-принтерів. Наша мета — надати вам найкраще обладнання для друку PLA, PETG, ABS та TPU пластиками. Забезпечуємо технічну підтримку та допомогу в калібруванні слайсерів.
      </p>
      <PrimaryButton>Переглянути більше</PrimaryButton>
    </section>
  );
}