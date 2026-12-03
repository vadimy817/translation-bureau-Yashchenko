// вступ з кнопками, статистика, 3 найпопулярніші послуги, кроки «Як ми працюємо», 3 останні відгуки, «Поділитися»
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/api';
import { useFetch } from '../hooks/useFetch';
import { useReviews } from '../hooks/useReviews';
import { sortServices } from '../utils/services';
import ServiceCard from '../components/services/ServiceCard';
import ReviewCard from '../components/reviews/ReviewCard';
import ShareButtons from '../components/common/ShareButtons';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';

const STATS = [
  { value: '15', label: 'років на ринку' },
  { value: '11', label: 'мов перекладу' },
  { value: '12 000+', label: 'виконаних замовлень' },
  { value: '24 год', label: 'термінові переклади' },
];

const STEPS = [
  { title: 'Заявка', text: 'Оформіть замовлення на сайті або надішліть скан документа на пошту.' },
  { title: 'Оцінка', text: 'Менеджер уточнить деталі, точну вартість і термін виконання.' },
  { title: 'Переклад', text: 'Над текстом працює профільний перекладач, після нього — редактор.' },
  { title: 'Видача', text: 'Забираєте готовий переклад в офісі або отримуєте поштою.' },
];

function HomePage() {
  const { data: services, loading, error } = useFetch(api.getServices);
  const { reviews } = useReviews();

  const popularServices = useMemo(
    () => (services ? sortServices(services, 'popular').slice(0, 3) : []),
    [services],
  );

  const lastReviews = reviews.slice(0, 3);

  return (
    <div className="home">
      <section className="intro">
        <div className="intro__text">
          <h1>Бюро перекладів у центрі Києва</h1>
          <p>
            Перекладаємо документи для посольств, університетів і роботодавців, засвідчуємо переклад у нотаріуса
            та ставимо апостиль. Ціну видно одразу — замовити можна онлайн.
          </p>
          <div className="intro__buttons">
            <Link to="/booking" className="btn btn--accent">
              Замовити переклад
            </Link>
            <Link to="/services" className="btn btn--outline">
              Каталог послуг
            </Link>
          </div>
        </div>

        <ul className="stats">
          {STATS.map((stat) => (
            <li key={stat.label} className="stats__item">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Популярні послуги</h2>
          <Link to="/services">Усі послуги →</Link>
        </div>
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        <div className="services-grid">
          {popularServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Як ми працюємо</h2>
        <ol className="steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="steps__item">
              <span className="steps__number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Останні відгуки</h2>
          <Link to="/reviews">Усі відгуки →</Link>
        </div>
        <div className="reviews-grid">
          {lastReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      <ShareButtons />
    </div>
  );
}

export default HomePage;
