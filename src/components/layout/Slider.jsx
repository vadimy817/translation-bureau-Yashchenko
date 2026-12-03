// Слайдер з 4 слайдів: автопрокрутка кожні 5 с, пауза при наведенні мишки, стрілки, крапки-перемикачі
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SafeImage from '../common/SafeImage';

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1600&h=500&fit=crop&q=75',
    title: 'Письмовий переклад з 10+ мов',
    text: 'Документи, договори, технічна та медична документація',
    link: '/services?category=written',
  },
  {
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&h=500&fit=crop&q=75',
    title: 'Нотаріальне засвідчення за 1 день',
    text: 'Працюємо з нотаріусом в одній будівлі',
    link: '/services?category=notary',
  },
  {
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&h=500&fit=crop&q=75',
    title: 'Усний переклад на переговорах',
    text: 'Послідовний, синхронний та онлайн-переклад',
    link: '/services?category=oral',
  },
  {
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1600&h=500&fit=crop&q=75',
    title: 'Локалізація сайтів і застосунків',
    text: 'Адаптуємо продукт під мову та культуру іншої країни',
    link: '/services?category=localization',
  },
];

const AUTOPLAY_DELAY = 5000;

function Slider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setPaused] = useState(false);

  const goTo = (index) => {
    // щоб з останнього слайда перейти на перший і навпаки
    setCurrent((index + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, AUTOPLAY_DELAY);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      className="slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="slider__track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {SLIDES.map((slide, index) => (
          <div className="slider__slide" key={slide.title} aria-hidden={index !== current}>
            <SafeImage src={slide.image} alt="" className="slider__image" />
            <div className="slider__caption">
              <h2>{slide.title}</h2>
              <p>{slide.text}</p>
              <Link to={slide.link} className="btn btn--accent btn--small" tabIndex={index === current ? 0 : -1}>
                Детальніше
              </Link>
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="slider__arrow slider__arrow--prev" onClick={() => goTo(current - 1)} aria-label="Попередній слайд">
        ‹
      </button>
      <button type="button" className="slider__arrow slider__arrow--next" onClick={() => goTo(current + 1)} aria-label="Наступний слайд">
        ›
      </button>

      <div className="slider__dots">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            className={`slider__dot ${index === current ? 'slider__dot--active' : ''}`}
            onClick={() => goTo(index)}
            aria-label={`Слайд ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Slider;
