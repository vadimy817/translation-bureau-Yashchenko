// Кнопки «Назад», номери сторінок, «Далі».
import { scrollContentToTop } from '../../utils/scroll';

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const goTo = (newPage) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;
    onChange(newPage);
    scrollContentToTop(true);
  };

  return (
    <nav className="pagination" aria-label="Сторінки">
      <button
        type="button"
        className="pagination__btn"
        onClick={() => goTo(page - 1)}
        disabled={page === 1}
      >
        ← Назад
      </button>

      {pages.map((number) => (
        <button
          key={number}
          type="button"
          className={`pagination__btn pagination__btn--number ${number === page ? 'pagination__btn--active' : ''}`}
          onClick={() => goTo(number)}
          aria-current={number === page ? 'page' : undefined}
        >
          {number}
        </button>
      ))}

      <button
        type="button"
        className="pagination__btn"
        onClick={() => goTo(page + 1)}
        disabled={page === totalPages}
      >
        Далі →
      </button>
    </nav>
  );
}

export default Pagination;
