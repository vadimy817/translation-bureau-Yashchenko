// Шапка: логотип, головне меню, кнопка «Каталог», панель користувача і слайдер під ними. Пам'ятає, чи відкрите мобільне меню
import { useState } from 'react';
import { Link } from 'react-router-dom';
import MainMenu from './MainMenu';
import UserPanel from './UserPanel';
import Slider from './Slider';

function Header({ onToggleSidebar }) {
  const [isMenuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__bar">
        <button
          type="button"
          className="header__burger"
          aria-label="Відкрити меню"
          aria-expanded={isMenuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo__mark">Л+</span>
          <span className="logo__text">
            Лінгва Плюс
            <small>бюро перекладів</small>
          </span>
        </Link>

        <MainMenu isOpen={isMenuOpen} onNavigate={() => setMenuOpen(false)} />

        <div className="header__actions">
          <button type="button" className="header__catalog-btn" onClick={onToggleSidebar}>
            Каталог
          </button>
          <UserPanel />
        </div>
      </div>

      <Slider />
    </header>
  );
}

export default Header;
