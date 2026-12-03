// Підвал: назва, контакти, кілька посилань, рік.
import { Link } from 'react-router-dom';
import { CONTACTS } from '../../constants';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <strong>Лінгва Плюс</strong>
          <p>Бюро перекладів у Києві з 2011 року</p>
        </div>
        <div>
          <p>{CONTACTS.phone}</p>
          <p>{CONTACTS.email}</p>
        </div>
        <div className="footer__links">
          <Link to="/services">Послуги</Link>
          <Link to="/booking">Замовити</Link>
          <Link to="/contacts">Контакти</Link>
        </div>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} Лінгва Плюс. Навчальний проєкт.</p>
    </footer>
  );
}

export default Footer;
