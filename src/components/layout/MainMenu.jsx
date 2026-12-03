// Головне горизонтальне меню з вертикальними роздільниками і підменю «Про бюро» та «Послуги». 
// Пункти описані масивом MENU, підпункти послуг будуються з CATEGORIES
import { Link, NavLink } from 'react-router-dom';
import { CATEGORIES } from '../../constants';

const MENU = [
  { title: 'Головна', path: '/' },
  {
    title: 'Про бюро',
    path: '/about',
    children: [
      { title: 'Про нас', path: '/about' },
      { title: 'Команда', path: '/about/team' },
      { title: 'Галерея', path: '/about/gallery' },
    ],
  },
  {
    title: 'Послуги',
    path: '/services',
    children: [
      { title: 'Усі послуги', path: '/services' },
      ...Object.entries(CATEGORIES).map(([key, title]) => ({
        title,
        path: `/services?category=${key}`,
      })),
    ],
  },
  { title: 'Замовити переклад', path: '/booking' },
  { title: 'Відгуки', path: '/reviews' },
  { title: 'Контакти', path: '/contacts' },
];

function MainMenu({ isOpen, onNavigate }) {
  return (
    <nav className={`main-menu ${isOpen ? 'main-menu--open' : ''}`} aria-label="Головне меню">
      <ul className="main-menu__list">
        {MENU.map((item) => (
          <li
            key={item.path}
            className={`main-menu__item ${item.children ? 'main-menu__item--has-sub' : ''}`}
          >
            <NavLink
              to={item.path}
              end={item.path === '/'}
              className="main-menu__link"
              onClick={onNavigate}
            >
              {item.title}
            </NavLink>

            {item.children && (
              <ul className="submenu">
                {item.children.map((child) => (
                  <li key={child.path}>
                    <Link to={child.path} className="submenu__link" onClick={onNavigate}>
                      {child.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MainMenu;
