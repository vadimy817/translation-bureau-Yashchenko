import { useEffect, useState } from 'react';

/**
 * Завантажує дані через передану функцію з api.js.
 * Повертає { data, loading, error }.
 * Приклад: const { data, loading, error } = useFetch(api.getServices);
 */
export function useFetch(request) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();

    request(controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        // запит скасовано, бо компонент зник зі сторінки — це не помилка
        if (error.name === 'AbortError') return;
        setState({ data: null, loading: false, error: error.message });
      });

    return () => controller.abort();
  }, [request]);

  return state;
}
