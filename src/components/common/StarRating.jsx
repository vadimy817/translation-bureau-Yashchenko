// Зірки. Два режими: показ оцінки або вибір оцінки кліком
const STARS = [1, 2, 3, 4, 5];

// Якщо передано onChange — зірки можна клікати (для форми відгуку)
function StarRating({ value, onChange }) {
  if (!onChange) {
    return (
      <span className="stars" aria-label={`Оцінка ${value} з 5`}>
        {STARS.map((star) => (
          <span key={star} className={star <= Math.round(value) ? 'stars__item stars__item--filled' : 'stars__item'}>
            ★
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className="stars stars--input" role="radiogroup" aria-label="Ваша оцінка">
      {STARS.map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={star === value}
          aria-label={`${star} з 5`}
          className={star <= value ? 'stars__item stars__item--filled' : 'stars__item'}
          onClick={() => onChange(star)}
        >
          ★
        </button>
      ))}
    </span>
  );
}

export default StarRating;
