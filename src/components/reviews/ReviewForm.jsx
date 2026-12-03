// Форма нового відгуку: вибір послуги (якщо треба), зірки, текст, перевірка. Неавторизованому пропонує увійти
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import StarRating from '../common/StarRating';

const MIN_TEXT_LENGTH = 10;

// services передаємо, якщо треба дати вибір послуги (сторінка "Відгуки")
function ReviewForm({ serviceId, services, onSubmit }) {
  const { user } = useAuth();
  const [selectedService, setSelectedService] = useState(serviceId ? String(serviceId) : '');
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [isSent, setSent] = useState(false);

  if (!user) {
    return (
      <div className="notice">
        Щоб залишити відгук, <Link to="/login">увійдіть</Link> або <Link to="/register">зареєструйтесь</Link>.
      </div>
    );
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!selectedService) return setError('Оберіть послугу.');
    if (rating === 0) return setError('Поставте оцінку від 1 до 5.');
    if (text.trim().length < MIN_TEXT_LENGTH) {
      return setError(`Відгук має містити щонайменше ${MIN_TEXT_LENGTH} символів.`);
    }

    onSubmit({
      serviceId: Number(selectedService),
      author: user.name,
      rating,
      text: text.trim(),
    });

    setRating(0);
    setText('');
    setError('');
    setSent(true);
  };

  return (
    <form className="form review-form" onSubmit={handleSubmit} noValidate>
      <h3>Залишити відгук</h3>

      {services && (
        <div className="form__field">
          <label htmlFor="review-service">Послуга</label>
          <select
            id="review-service"
            value={selectedService}
            onChange={(event) => setSelectedService(event.target.value)}
          >
            <option value="">— оберіть послугу —</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="form__field">
        <span className="form__label">Оцінка</span>
        <StarRating value={rating} onChange={setRating} />
      </div>

      <div className="form__field">
        <label htmlFor="review-text">Ваш відгук</label>
        <textarea
          id="review-text"
          rows="4"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setSent(false);
          }}
          placeholder="Що сподобалось, а що можна покращити?"
        />
      </div>

      {error && <p className="form__error">{error}</p>}
      {isSent && <p className="form__success">Дякуємо! Ваш відгук опубліковано.</p>}

      <button type="submit" className="btn">
        Надіслати відгук
      </button>
    </form>
  );
}

export default ReviewForm;
