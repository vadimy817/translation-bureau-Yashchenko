// Форма фільтрів каталогу: пошук, категорія, мова, ціна до, сортування, чекбокс «терміново», «Скинути».
import { CATEGORIES, LANGUAGES, SORT_OPTIONS } from '../../constants';

function ServiceFilters({ filters, onChange, onReset }) {
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    onChange(name, type === 'checkbox' ? checked : value);
  };

  return (
    <form className="filters" onSubmit={(event) => event.preventDefault()} role="search">
      <div className="filters__field filters__field--search">
        <label htmlFor="query">Пошук</label>
        <input
          id="query"
          name="query"
          type="search"
          placeholder="Наприклад, диплом або апостиль"
          value={filters.query}
          onChange={handleChange}
        />
      </div>

      <div className="filters__field">
        <label htmlFor="category">Категорія</label>
        <select id="category" name="category" value={filters.category} onChange={handleChange}>
          <option value="">Усі категорії</option>
          {Object.entries(CATEGORIES).map(([key, title]) => (
            <option key={key} value={key}>
              {title}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__field">
        <label htmlFor="language">Мова</label>
        <select id="language" name="language" value={filters.language} onChange={handleChange}>
          <option value="">Усі мови</option>
          {Object.entries(LANGUAGES).map(([code, title]) => (
            <option key={code} value={code}>
              {title}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__field">
        <label htmlFor="maxPrice">Ціна до, грн</label>
        <input
          id="maxPrice"
          name="maxPrice"
          type="number"
          min="0"
          step="50"
          placeholder="Будь-яка"
          value={filters.maxPrice}
          onChange={handleChange}
        />
      </div>

      <div className="filters__field">
        <label htmlFor="sortBy">Сортування</label>
        <select id="sortBy" name="sortBy" value={filters.sortBy} onChange={handleChange}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__bottom">
        <label className="checkbox">
          <input type="checkbox" name="onlyUrgent" checked={filters.onlyUrgent} onChange={handleChange} />
          Лише з терміновим виконанням
        </label>
        <button type="button" className="btn btn--link" onClick={onReset}>
          Скинути фільтри
        </button>
      </div>
    </form>
  );
}

export default ServiceFilters;
