// пошук, фільтри, сортування, пагінація
import { useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { api } from '../api/api';
import { ITEMS_PER_PAGE } from '../constants';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { usePagination } from '../hooks/usePagination';
import { filterServices, sortServices } from '../utils/services';
import ServiceFilters from '../components/services/ServiceFilters';
import ServiceCard from '../components/services/ServiceCard';
import Pagination from '../components/common/Pagination';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';

const DEFAULT_FILTERS = {
  query: '',
  category: '',
  language: '',
  maxPrice: '',
  onlyUrgent: false,
  sortBy: 'popular',
};

function ServicesCatalog() {
  const [searchParams] = useSearchParams();
  const { data: services, loading, error } = useFetch(api.getServices);

  // початкові фільтри беремо з адреси (?category=oral, ?lang=en) — так працюють посилання з меню
  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    category: searchParams.get('category') || '',
    language: searchParams.get('lang') || '',
  }));

  const debouncedQuery = useDebounce(filters.query, 300);

  // перераховуємо список тільки коли змінились дані або фільтри
  const visibleServices = useMemo(() => {
    if (!services) return [];
    const filtered = filterServices(services, { ...filters, query: debouncedQuery });
    return sortServices(filtered, filters.sortBy);
  }, [services, filters, debouncedQuery]);

  const { page, setPage, totalPages, pageItems } = usePagination(visibleServices, ITEMS_PER_PAGE);

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  return (
    <div className="services-page">
      <h1>Каталог послуг</h1>
      <p className="page-lead">
        Ціни вказані за стандартний термін. Для термінових замовлень діє коефіцієнт ×1,5.
      </p>

      <ServiceFilters filters={filters} onChange={handleFilterChange} onReset={resetFilters} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {services && (
        <>
          <p className="results-count">
            Знайдено послуг: <strong>{visibleServices.length}</strong>
          </p>

          {visibleServices.length === 0 ? (
            <div className="empty">
              <p>За вашим запитом нічого не знайдено.</p>
              <button type="button" className="btn btn--outline btn--small" onClick={resetFilters}>
                Скинути фільтри
              </button>
            </div>
          ) : (
            <div className="services-grid">
              {pageItems.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}

          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}

// key = рядок запиту: при переході з меню на іншу категорію каталог створюється заново з новими фільтрами
function ServicesPage() {
  const { search } = useLocation();
  return <ServicesCatalog key={search} />;
}

export default ServicesPage;
