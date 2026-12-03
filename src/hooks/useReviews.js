// усі відгуки разом
import { useMemo } from 'react';
import { api } from '../api/api';
import { STORAGE_KEYS } from '../constants';
import { generateId, getTodayISO } from '../utils/format';
import { useFetch } from './useFetch';
import { useLocalStorage } from './useLocalStorage';

// Відгуки = готові відгуки з reviews.json + ті, що залишили користувачі (localStorage)
export function useReviews() {
  const { data, loading, error } = useFetch(api.getReviews);
  const [userReviews, setUserReviews] = useLocalStorage(STORAGE_KEYS.reviews, []);

  const reviews = useMemo(() => [...userReviews, ...(data || [])], [data, userReviews]);

  const addReview = (review) => {
    const newReview = { ...review, id: generateId(), date: getTodayISO() };
    setUserReviews((prev) => [newReview, ...prev]);
  };

  return { reviews, loading, error, addReview };
}
