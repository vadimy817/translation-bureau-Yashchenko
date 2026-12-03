// файл налаштувань і довідників, значення, які використовуються в кількох місцях сайту
export const ITEMS_PER_PAGE = 8;
export const REVIEWS_PER_PAGE = 6;
export const URGENT_COEFFICIENT = 1.5;

export const CATEGORIES = {
  written: 'Письмовий переклад',
  oral: 'Усний переклад',
  notary: 'Нотаріальні послуги',
  localization: 'Локалізація',
  editing: 'Редагування та верстка',
};

export const LANGUAGES = {
  en: 'Англійська',
  de: 'Німецька',
  pl: 'Польська',
  fr: 'Французька',
  es: 'Іспанська',
  it: 'Італійська',
  cs: 'Чеська',
  zh: 'Китайська',
  ja: 'Японська',
  tr: 'Турецька',
  ar: 'Арабська',
};

export const SORT_OPTIONS = [
  { value: 'popular', label: 'За популярністю' },
  { value: 'price-asc', label: 'Спочатку дешевші' },
  { value: 'price-desc', label: 'Спочатку дорожчі' },
  { value: 'title', label: 'За назвою (А–Я)' },
];

export const STORAGE_KEYS = {
  users: 'lp_users',
  currentUser: 'lp_current_user',
  bookings: 'lp_bookings',
  reviews: 'lp_reviews',
};

export const CONTACTS = {
  address: 'м. Київ, вул. Богдана Хмельницького, 32, офіс 14',
  phone: '+380 (44) 123-45-67',
  email: 'info@lingvaplus.com.ua',
  schedule: 'Пн–Пт: 9:00–19:00, Сб: 10:00–15:00',
  lat: 50.4458,
  lng: 30.5101,
};
