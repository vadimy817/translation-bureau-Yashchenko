// Ліве меню з sidebar.json. Рекурсивний SidebarItem малює вкладені рівні з відступом. 
// Розгортання й згортання, підсвічування активного пункту. На телефоні — виїзна шторка
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../../api/api';
import { useFetch } from '../../hooks/useFetch';
import Loader from '../common/Loader';

// Один пункт меню. Якщо є children — рендерить сам себе рекурсивно з level + 1
function SidebarItem({ item, level, onNavigate }) {
  const { pathname, search } = useLocation();
  const [isOpen, setOpen] = useState(level === 0);
  const hasChildren = Boolean(item.children?.length);
  const isActive = item.link === pathname + search;

  return (
    <li className={`sidebar__item ${level === 0 ? 'sidebar__item--root' : ''}`} style={{ '--level': level }}>
      <div className={`sidebar__row ${isActive ? 'sidebar__row--active' : ''}`}>
        {item.link ? (
          <Link to={item.link} className="sidebar__link" onClick={onNavigate}>
            {item.title}
          </Link>
        ) : (
          <button type="button" className="sidebar__link sidebar__link--group" onClick={() => setOpen(!isOpen)}>
            {item.title}
          </button>
        )}

        {hasChildren && (
          <button
            type="button"
            className={`sidebar__toggle ${isOpen ? 'sidebar__toggle--open' : ''}`}
            onClick={() => setOpen(!isOpen)}
            aria-label={isOpen ? 'Згорнути' : 'Розгорнути'}
          >
            ▸
          </button>
        )}
      </div>

      {hasChildren && isOpen && (
        <ul className="sidebar__list">
          {item.children.map((child) => (
            <SidebarItem key={child.title} item={child} level={level + 1} onNavigate={onNavigate} />
          ))}
        </ul>
      )}
    </li>
  );
}

function Sidebar({ isOpen, onClose }) {
  const { data: menu, loading, error } = useFetch(api.getSidebarMenu);

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__header">
          <span>Каталог послуг</span>
          <button type="button" className="sidebar__close" onClick={onClose} aria-label="Закрити">
            ×
          </button>
        </div>

        {loading && <Loader small />}
        {error && <p className="sidebar__error">Меню тимчасово недоступне</p>}
        {menu && (
          <ul className="sidebar__list">
            {menu.map((item) => (
              <SidebarItem key={item.title} item={item} level={0} onNavigate={onClose} />
            ))}
          </ul>
        )}
      </aside>

      {isOpen && <div className="sidebar__overlay" onClick={onClose} />}
    </>
  );
}

export default Sidebar;
