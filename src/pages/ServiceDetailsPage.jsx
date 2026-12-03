// Одна послуга: опис, що входить, мови, ціна, кнопка «Замовити», середній рейтинг, відгуки, форма відгуку. Якщо id не існує — «Послугу не знайдено»
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/api';
import { CATEGORIES, URGENT_COEFFICIENT } from '../constants';
import { useFetch } from '../hooks/useFetch';
import { useReviews } from '../hooks/useReviews';
import { formatPrice, getLanguageName } from '../utils/format';
import { getAverageRating } from '../utils/services';
import ReviewCard from '../components/reviews/ReviewCard';
import ReviewForm from '../components/reviews/ReviewForm';
import StarRating from '../components/common/StarRating';
import ShareButtons from '../components/common/ShareButtons';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';

function ServiceDetailsPage() {
  const { id } = useParams();
  const { data: services, loading, error } = useFetch(api.getServices);
  const { reviews, addReview } = useReviews();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const service = services.find((item) => String(item.id) === id);

  if (!service) {
    return (
      <div className="empty">
        <h1>Послугу не знайдено</h1>
        <p>Можливо, її видалили або посилання неправильне.</p>
        <Link to="/services" className="btn">
          До каталогу
        </Link>
      </div>
    );
  }

  const serviceReviews = reviews.filter((review) => review.serviceId === service.id);
  const average = getAverageRating(serviceReviews);

  return (
    <div className="service-details">
      <div className="service-details__main">
        <span className={`tag tag--${service.category}`}>{CATEGORIES[service.category]}</span>
        <h1>{service.title}</h1>

        {serviceReviews.length > 0 && (
          <div className="service-details__rating">
            <StarRating value={average} />
            <span>
              {average} · {serviceReviews.length} відгук(ів)
            </span>
          </div>
        )}

        <p className="service-details__description">{service.description}</p>

        <h2>Що входить у послугу</h2>
        <ul className="check-list">
          {service.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>Мови</h2>
        <ul className="lang-list">
          {service.languages.map((code) => (
            <li key={code}>{getLanguageName(code)}</li>
          ))}
        </ul>
      </div>

      <aside className="order-box">
        <div className="order-box__price">
          від {formatPrice(service.price)}
          <span> / {service.unit}</span>
        </div>
        <dl className="order-box__info">
          <dt>Термін</dt>
          <dd>{service.term}</dd>
          <dt>Терміново</dt>
          <dd>{service.urgent ? `так, ×${URGENT_COEFFICIENT} до ціни` : 'немає'}</dd>
        </dl>
        <Link to={`/booking?service=${service.id}`} className="btn btn--accent btn--block">
          Замовити онлайн
        </Link>
        <ShareButtons title={`${service.title} — Лінгва Плюс`} />
      </aside>

      <section className="service-details__reviews">
        <h2>Відгуки про послугу</h2>
        {serviceReviews.length === 0 && <p className="muted">Поки що немає відгуків. Будьте першим!</p>}
        <div className="reviews-grid">
          {serviceReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
        <ReviewForm serviceId={service.id} onSubmit={addReview} />
      </section>
    </div>
  );
}

export default ServiceDetailsPage;
