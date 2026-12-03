// поділ на сторінки
import { useState } from 'react';

// Клієнтська пагінація: ріже масив на сторінки
export function usePagination(items, perPage) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  // якщо після фільтрації сторінок стало менше — не виходимо за межі
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * perPage;
  const pageItems = items.slice(start, start + perPage);

  return { page: currentPage, setPage, totalPages, pageItems };
}
