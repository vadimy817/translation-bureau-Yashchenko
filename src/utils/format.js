// допоміжні функціЇ для перетворення даних у зручний винляд вигляд
import { LANGUAGES } from '../constants';

export function formatPrice(value) {
  return `${Number(value).toLocaleString('uk-UA')} грн`;
}

export function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function getLanguageName(code) {
  return LANGUAGES[code] || code;
}

// "Ганна Литвиненко" -> "ГЛ"
export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function getTodayISO() {
  return new Date().toISOString().slice(0, 10);
}

// простий унікальний id на основі часу (для замовлень і відгуків)
export function generateId() {
  return Date.now();
}
