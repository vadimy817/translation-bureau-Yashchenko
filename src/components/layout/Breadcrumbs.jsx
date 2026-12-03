// Хлібні крихти. Будуються з адреси; для послуги показують її назву, для каталогу з 
// категорією — назву категорії. На головній не показуються
import { Link, useLocation } from 'react-router-dom';
import { api } from '../../api/api';
import { useFetch } from '../../hooks/useFetch';
import { CATEGORIES } from '../../constants';

const TITLES = {
  about: 'Про бюро',
  team: 'Команда',
  gallery: 'Галерея',
  services: 'Послуги',
  booking: 'Замовлення перекладу',
  reviews: 'Відгуки',
  contacts: 'Контакти',
  login: 'Вхід',
  register: 'Реєстрація',
  profile: 'Особистий кабінет',
};

function Breadcrumbs() {
  const { pathname, search } = useLocation();
  const { data: services } = useFetch(api.getServices);

  if (pathname === '/') return null;

  const segments = pathname.split('/').filter(Boolean);

  const crumbs = segments.map((segment, index) => {
    const path = '/' + segments.slice(0, index + 1).join('/');
    let title = TITLES[segment];

    // /services/5 -> показуємо назву послуги замість id
    if (segments[0] === 'services' && index === 1) {
      const service = services?.find((item) => String(item.id) === segment);
      title = service ? service.title : 'Послуга';
    }

    return { path, title: title || 'Сторінка не знайдена' };
  });

  // /services?category=oral -> додаємо назву категорії
  const category = new URLSearchParams(search).get('category');
  if (pathname === '/services' && CATEGORIES[category]) {
    crumbs.push({ path: `/services?category=${category}`, title: CATEGORIES[category] });
  }

  return (
    <nav className="breadcrumbs" aria-label="Хлібні крихти">
      <ol className="breadcrumbs__list">
        <li>
          <Link to="/">Головна</Link>
        </li>
        {crumbs.map((crumb, index) => (
          <li key={crumb.path}>
            {index === crumbs.length - 1 ? (
              <span aria-current="page">{crumb.title}</span>
            ) : (
              <Link to={crumb.path}>{crumb.title}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
