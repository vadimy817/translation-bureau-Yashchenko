# Лінгва Плюс — бюро перекладів

Персональний проєкт з веб-технологій. Тема №18 «Бюро перекладів»: інформація про бюро, каталог послуг з цінами, онлайн-замовлення послуги та відгуки.

Виконав: Ященко Вадим

## Технології

- React 19 + Vite
- React Router (SPA, `HashRouter`)
- SCSS (змінні, міксини, `@each`, модулі `@use`)
- ESLint
- Дані зберігаються в JSON-файлах (`public/data`), користувачі, замовлення та нові відгуки — у `localStorage`

## Запуск

```bash
npm install
npm run dev      # режим розробки
npm run lint     # перевірка коду ESLint
npm run build    # збірка в папку dist
```

## Структура

```
public/data/          JSON з даними (послуги, відгуки, команда, галерея, ліве меню)
src/api/              завантаження JSON з кешуванням та обробкою помилок
src/hooks/            useFetch, useDebounce, usePagination, useLocalStorage, useAuth, useReviews
src/context/          авторизація (AuthProvider)
src/utils/            форматування, валідація, фільтрація/сортування, робота з localStorage
src/components/
  layout/             шапка, слайдер, головне меню, ліве меню, хлібні крихти, підвал
  common/             пагінація, лоадер, помилка, зірки, «поділитися», lightbox тощо
  services/           картка послуги, фільтри
  reviews/            картка відгуку, форма відгуку
src/pages/            сторінки
src/styles/           SCSS
```

## Виконання вимог

| Вимога | Де реалізовано |
| --- | --- |
| Слайдер + горизонтальне меню з вертикальними роздільниками та підменю | `Slider.jsx`, `MainMenu.jsx`, `_header.scss` |
| Хлібні крихти над контентом | `Breadcrumbs.jsx` |
| Контент тягнеться на весь простір, прокручується тільки він | `_layout.scss` (flex, `overflow` у `.content`) |
| Без горизонтального скролу, адаптивність | медіазапити в SCSS, бургер-меню, ліве меню-шторка |
| Галерея 300×300, оригінали різного розміру | `GalleryPage.jsx`, `object-fit: cover`, `gallery.json` |
| Клієнтська пагінація (≤10 елементів) | `usePagination.js`, `Pagination.jsx` — послуги (9), відгуки (6) |
| Сортування та фільтрація | `ServicesPage.jsx`, `ReviewsPage.jsx`, `utils/services.js` |
| Пошук | поле пошуку в каталозі (з затримкою `useDebounce`) |
| Карта на сторінці «Контакти» | `ContactsPage.jsx` (OpenStreetMap) |
| Швидкодія | `useMemo`, debounce, кеш JSON, `loading="lazy"` для зображень |
| Обробка помилок | `api.js`, `ErrorBoundary`, `ErrorMessage`, `SafeImage`, try/catch для localStorage |
| ESLint, CSS-препроцесор | `eslint.config.js`, SCSS |
| Ліве меню з рівнями вкладеності (відступ X, ширина Y, свій скрол) | `Sidebar.jsx`, `_sidebar.scss` (`$sidebar-indent`, `$sidebar-width`) |
| SPA | React Router |
| Шерінг у соцмережах | `ShareButtons.jsx` |
| Реєстрація / вхід, користувач у шапці | `AuthProvider.jsx`, `UserPanel.jsx`, вхід через Google — `GoogleLoginButton.jsx` |

## Вхід через Google

1. Створити OAuth Client ID у [Google Cloud Console](https://console.cloud.google.com/apis/credentials) (тип «Web application»).
2. В «Authorized JavaScript origins» додати `http://localhost:5173` та адресу сайту на GitHub Pages.
3. Скопіювати `.env.example` в `.env` і вписати ключ у `VITE_GOOGLE_CLIENT_ID`.

Без ключа кнопка Google не показується, звичайна реєстрація працює.

## Публікація на GitHub Pages

У репозиторії є workflow `.github/workflows/deploy.yml`. У налаштуваннях репозиторію: **Settings → Pages → Source: GitHub Actions**. Після кожного push у `main` сайт збирається і публікується автоматично.
