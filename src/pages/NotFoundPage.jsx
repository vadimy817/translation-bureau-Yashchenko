// Сторінка 404 з кнопкою «На головну»
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="not-found">
      <span className="not-found__code">404</span>
      <h1>Сторінку не знайдено</h1>
      <p>Можливо, адресу введено з помилкою або сторінку було видалено.</p>
      <Link to="/" className="btn">
        На головну
      </Link>
    </div>
  );
}

export default NotFoundPage;
