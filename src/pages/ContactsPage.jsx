// Адреса, телефон, графік, карта OpenStreetMap (<iframe>), форма «Написати нам» з перевіркою
import { useState } from 'react';
import { CONTACTS } from '../constants';
import { isValidEmail } from '../utils/validation';
import FormField from '../components/common/FormField';

// Карта OpenStreetMap через iframe — не потрібен API-ключ
const delta = 0.006;
const MAP_URL =
  'https://www.openstreetmap.org/export/embed.html' +
  `?bbox=${CONTACTS.lng - delta}%2C${CONTACTS.lat - delta / 2}%2C${CONTACTS.lng + delta}%2C${CONTACTS.lat + delta / 2}` +
  `&layer=mapnik&marker=${CONTACTS.lat}%2C${CONTACTS.lng}`;
const MAP_LINK = `https://www.openstreetmap.org/?mlat=${CONTACTS.lat}&mlon=${CONTACTS.lng}#map=17/${CONTACTS.lat}/${CONTACTS.lng}`;

function ContactsPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSent, setSent] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: undefined });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Вкажіть ім’я';
    if (!isValidEmail(form.email)) newErrors.email = 'Некоректний email';
    if (form.message.trim().length < 5) newErrors.message = 'Напишіть повідомлення';
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSent(true);
      setForm({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="contacts">
      <h1>Контакти</h1>

      <div className="contacts__grid">
        <div className="contacts__info">
          <dl>
            <dt>Адреса</dt>
            <dd>{CONTACTS.address}</dd>
            <dt>Телефон</dt>
            <dd>
              <a href={`tel:${CONTACTS.phone.replace(/[^\d+]/g, '')}`}>{CONTACTS.phone}</a>
            </dd>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
            </dd>
            <dt>Графік роботи</dt>
            <dd>{CONTACTS.schedule}</dd>
          </dl>
          <p className="muted">5 хвилин пішки від станції метро «Театральна».</p>
        </div>

        <div className="contacts__map">
          <iframe title="Розташування бюро на карті" src={MAP_URL} loading="lazy" />
          <a href={MAP_LINK} target="_blank" rel="noopener noreferrer">
            Відкрити більшу карту
          </a>
        </div>
      </div>

      <h2>Написати нам</h2>
      <form className="form contacts__form" onSubmit={handleSubmit} noValidate>
        <div className="form__row">
          <FormField label="Ім’я" htmlFor="c-name" error={errors.name}>
            <input id="c-name" name="name" value={form.name} onChange={handleChange} />
          </FormField>
          <FormField label="Email" htmlFor="c-email" error={errors.email}>
            <input id="c-email" name="email" type="email" value={form.email} onChange={handleChange} />
          </FormField>
        </div>
        <FormField label="Повідомлення" htmlFor="c-message" error={errors.message}>
          <textarea id="c-message" name="message" rows="4" value={form.message} onChange={handleChange} />
        </FormField>
        {isSent && <p className="form__success">Повідомлення надіслано. Ми відповімо протягом робочого дня.</p>}
        <button type="submit" className="btn">
          Надіслати
        </button>
      </form>
    </div>
  );
}

export default ContactsPage;
