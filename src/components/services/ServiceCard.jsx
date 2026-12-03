// Картка послуги: категорія, позначка «Є терміново», назва-посилання, опис, до 4 мов (решта як «+3»), ціна, термін, кнопка «Замовити»
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../constants';
import { formatPrice, getLanguageName } from '../../utils/format';

const MAX_LANGUAGES = 4;

function ServiceCard({ service }) {
  const visibleLanguages = service.languages.slice(0, MAX_LANGUAGES);
  const hiddenCount = service.languages.length - visibleLanguages.length;

  return (
    <article className="service-card">
      <div className="service-card__top">
        <span className={`tag tag--${service.category}`}>{CATEGORIES[service.category]}</span>
        {service.urgent && <span className="service-card__urgent">Є терміново</span>}
      </div>

      <h3 className="service-card__title">
        <Link to={`/services/${service.id}`}>{service.title}</Link>
      </h3>
      <p className="service-card__text">{service.description}</p>

      <ul className="service-card__langs">
        {visibleLanguages.map((code) => (
          <li key={code}>{getLanguageName(code)}</li>
        ))}
        {hiddenCount > 0 && <li>+{hiddenCount}</li>}
      </ul>

      <div className="service-card__bottom">
        <div>
          <span className="service-card__price">від {formatPrice(service.price)}</span>
          <span className="service-card__unit"> / {service.unit}</span>
          <div className="service-card__term">Термін: {service.term}</div>
        </div>
        <Link to={`/booking?service=${service.id}`} className="btn btn--small">
          Замовити
        </Link>
      </div>
    </article>
  );
}

export default ServiceCard;
