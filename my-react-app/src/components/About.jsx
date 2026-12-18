import { useState } from 'react';
import PrimaryButton from './PrimaryButton';
import './About.css';

export default function About() {
  const [showMore, setShowMore] = useState(false);

  const extraArticles = [
    {
      id: 1,
      title: "Калібрування та налаштування профілів",
      text: "Допомагаємо налаштувати Elegoo Cura, OrcaSlicer та PrusaSlicer: від ідеального першого шару до деревоподібних підтримок."
    },
    {
      id: 2,
      title: "Широкий вибір філаментів та смол",
      text: "Консультуємо щодо вибору PLA, PETG, TPU та інженерних пластиків або фотополімерних смол під ваші конкретні технічні задачі."
    },
    {
      id: 3,
      title: "Гарантійне обслуговування",
      text: "Власний сервісний центр у Львові: швидка заміна сопел, нагрівальних блоків, ременів та оновлення прошивки Klipper/Marlin."
    }
  ];

  return (
    <section id="about" className="shop about-section">
      <h2>Про нас</h2>
      <p className="about-text">
        Ми — спеціалізований магазин 3D-принтерів. Наша мета — надати вам найкраще обладнання для друку PLA, PETG, ABS та TPU пластиками. Забезпечуємо технічну підтримку та допомогу в калібруванні слайсерів.
      </p>

      <div className={`about-collapse-wrapper ${showMore ? 'open' : ''}`}>
        <div className="about-extra-grid">
          {extraArticles.map(article => (
            <div key={article.id} className="about-card">
              <h3>{article.title}</h3>
              <p>{article.text}</p>
            </div>
          ))}
        </div>
      </div>

      <PrimaryButton onClick={() => setShowMore(!showMore)}>
        {showMore ? "Приховати деталі" : "Переглянути більше"}
      </PrimaryButton>
    </section>
  );
}