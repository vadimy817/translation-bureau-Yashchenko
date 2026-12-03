// Картка відгуку: аватар, автор, дата, зірки, текст. На сторінці «Відгуки» додатково показує назву послуги
import { Link } from 'react-router-dom';
import StarRating from '../common/StarRating';
import Avatar from '../common/Avatar';
import { formatDate } from '../../utils/format';

function ReviewCard({ review, serviceTitle }) {
  return (
    <article className="review-card">
      <header className="review-card__header">
        <Avatar name={review.author} />
        <div>
          <div className="review-card__author">{review.author}</div>
          <time className="review-card__date" dateTime={review.date}>
            {formatDate(review.date)}
          </time>
        </div>
        <StarRating value={review.rating} />
      </header>

      {serviceTitle && (
        <Link to={`/services/${review.serviceId}`} className="review-card__service">
          {serviceTitle}
        </Link>
      )}
      <p className="review-card__text">{review.text}</p>
    </article>
  );
}

export default ReviewCard;
