// середня оцінка, фільтр за послугою й оцінкою, сортування, пагінація, форма нового відгуку
import { useMemo, useState } from 'react';
import { api } from '../api/api';
import { REVIEWS_PER_PAGE } from '../constants';
import { useFetch } from '../hooks/useFetch';
import { useReviews } from '../hooks/useReviews';
import { usePagination } from '../hooks/usePagination';
import { getAverageRating } from '../utils/services';
import ReviewCard from '../components/reviews/ReviewCard';
import ReviewForm from '../components/reviews/ReviewForm';
import StarRating from '../components/common/StarRating';
import Pagination from '../components/common/Pagination';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';

const SORTS = {
  new: (a, b) => b.date.localeCompare(a.date),
  old: (a, b) => a.date.localeCompare(b.date),
  best: (a, b) => b.rating - a.rating,
  worst: (a, b) => a.rating - b.rating,
};

function ReviewsPage() {
  const { reviews, loading, error, addReview } = useReviews();
  const { data: services } = useFetch(api.getServices);

  const [serviceFilter, setServiceFilter] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('new');

  // id послуги -> назва, щоб не шукати в масиві для кожного відгуку
  const serviceTitles = useMemo(() => {
    const map = {};
    services?.forEach((service) => {
      map[service.id] = service.title;
    });
    return map;
  }, [services]);

  const visibleReviews = useMemo(() => {
    return reviews
      .filter((review) => !serviceFilter || review.serviceId === Number(serviceFilter))
      .filter((review) => review.rating >= minRating)
      .sort(SORTS[sortBy]);
  }, [reviews, serviceFilter, minRating, sortBy]);

  const { page, setPage, totalPages, pageItems } = usePagination(visibleReviews, REVIEWS_PER_PAGE);
  const average = getAverageRating(reviews);

  const changeFilter = (setter) => (event) => {
    setter(event.target.value);
    setPage(1);
  };

  return (
    <div className="reviews-page">
      <h1>Відгуки клієнтів</h1>

      {!loading && !error && (
        <div className="rating-summary">
          <strong>{average}</strong>
          <StarRating value={average} />
          <span>на основі {reviews.length} відгуків</span>
        </div>
      )}

      <div className="filters filters--compact">
        <div className="filters__field">
          <label htmlFor="review-filter-service">Послуга</label>
          <select id="review-filter-service" value={serviceFilter} onChange={changeFilter(setServiceFilter)}>
            <option value="">Усі послуги</option>
            {services?.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
        <div className="filters__field">
          <label htmlFor="review-filter-rating">Оцінка</label>
          <select
            id="review-filter-rating"
            value={minRating}
            onChange={(event) => {
              setMinRating(Number(event.target.value));
              setPage(1);
            }}
          >
            <option value="0">Будь-яка</option>
            <option value="5">Тільки 5 ★</option>
            <option value="4">4 ★ і вище</option>
            <option value="3">3 ★ і вище</option>
          </select>
        </div>
        <div className="filters__field">
          <label htmlFor="review-sort">Сортування</label>
          <select id="review-sort" value={sortBy} onChange={changeFilter(setSortBy)}>
            <option value="new">Спочатку нові</option>
            <option value="old">Спочатку старі</option>
            <option value="best">Спочатку позитивні</option>
            <option value="worst">Спочатку негативні</option>
          </select>
        </div>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <>
          {visibleReviews.length === 0 && <p className="empty">Відгуків за цими умовами немає.</p>}
          <div className="reviews-grid reviews-grid--two">
            {pageItems.map((review) => (
              <ReviewCard key={review.id} review={review} serviceTitle={serviceTitles[review.serviceId]} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}

      {services && <ReviewForm services={services} onSubmit={addReview} />}
    </div>
  );
}

export default ReviewsPage;
