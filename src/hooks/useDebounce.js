// затримка для пошуку
import { useEffect, useState } from 'react';

// Повертає значення із затримкою, щоб пошук не перераховувався на кожну літеру
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
