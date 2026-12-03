// історія, фото офісу, переваги, документи. Дані прямо в файлі, без JSON
import { Link } from 'react-router-dom';
import SafeImage from '../components/common/SafeImage';
import ShareButtons from '../components/common/ShareButtons';

const ADVANTAGES = [
  { title: 'Профільні перекладачі', text: 'Юридичні тексти перекладають юристи, медичні — люди з медичною освітою.' },
  { title: 'Редактор на кожному замовленні', text: 'Перед видачею переклад перевіряє другий спеціаліст.' },
  { title: 'Нотаріус поруч', text: 'Засвідчуємо переклади в день готовності без додаткових поїздок.' },
  { title: 'Конфіденційність', text: 'Підписуємо NDA, документи зберігаються лише на час виконання замовлення.' },
];

function AboutPage() {
  return (
    <div className="about">
      <h1>Про бюро «Лінгва Плюс»</h1>

      <div className="about__intro">
        <div>
          <p>
            Бюро працює з 2011 року. Починали вдвох з перекладу документів для студентів, які вступали до
            університетів Німеччини та Польщі. Зараз у команді 8 штатних перекладачів і понад 30 позаштатних
            спеціалістів.
          </p>
          <p>
            Основна частина замовлень — переклад особистих документів з нотаріальним засвідченням, апостиль та
            юридичні переклади для бізнесу. Також беремо усні переклади та локалізацію сайтів.
          </p>
          <div className="intro__buttons">
            <Link to="/about/team" className="btn btn--outline">
              Наша команда
            </Link>
            <Link to="/about/gallery" className="btn btn--outline">
              Фото офісу
            </Link>
          </div>
        </div>
        <SafeImage
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&h=600&fit=crop&q=75"
          alt="Офіс бюро перекладів"
          className="about__image"
        />
      </div>

      <h2>Чому обирають нас</h2>
      <div className="advantages">
        {ADVANTAGES.map((item) => (
          <div key={item.title} className="advantages__item">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <h2>Документи та членство</h2>
      <ul className="check-list">
        <li>Член Асоціації перекладачів України</li>
        <li>Договір з приватним нотаріусом Київського міського нотаріального округу</li>
        <li>Перекладачі мають дипломи філологів та профільних спеціальностей</li>
      </ul>

      <ShareButtons title="Про бюро перекладів «Лінгва Плюс»" />
    </div>
  );
}

export default AboutPage;
