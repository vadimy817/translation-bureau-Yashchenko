// Онлайн-замовлення: форма, розрахунок вартості «на льоту», перевірка полів, збереження в localStorage, екран «Замовлення прийнято». Тільки для авторизованих
import { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { api } from '../api/api';
import { STORAGE_KEYS, URGENT_COEFFICIENT } from '../constants';
import { useAuth } from '../hooks/useAuth';
import { useFetch } from '../hooks/useFetch';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatPrice, generateId, getLanguageName, getTodayISO } from '../utils/format';
import { calculatePrice } from '../utils/services';
import { validateBooking } from '../utils/validation';
import FormField from '../components/common/FormField';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';

const DELIVERY_OPTIONS = [
  { value: 'office', label: 'Заберу в офісі' },
  { value: 'post', label: 'Нова пошта' },
  { value: 'email', label: 'Скан на email' },
];

function BookingForm() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { data: services, loading, error } = useFetch(api.getServices);
  const [, setBookings] = useLocalStorage(STORAGE_KEYS.bookings, []);

  const today = getTodayISO();
  const [form, setForm] = useState({
    serviceId: searchParams.get('service') || '',
    language: '',
    direction: 'from-uk',
    amount: 1,
    urgent: false,
    deadline: '',
    delivery: 'office',
    phone: '',
    comment: '',
    fileName: '',
  });
  const [errors, setErrors] = useState({});
  const [createdBooking, setCreatedBooking] = useState(null);

  if (!user) {
    return (
      <div className="notice">
        Щоб оформити замовлення та бачити його статус в особистому кабінеті,{' '}
        <Link to="/login">увійдіть</Link> або <Link to="/register">зареєструйтесь</Link>.
      </div>
    );
  }
  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const service = services.find((item) => String(item.id) === form.serviceId);
  const total = calculatePrice(service, Number(form.amount), form.urgent, URGENT_COEFFICIENT);

  const handleChange = (event) => {
    const { name, value, type, checked, files } = event.target;
    let newValue = value;
    if (type === 'checkbox') newValue = checked;
    if (type === 'file') newValue = files[0]?.name || '';

    setForm((prev) => {
      const next = { ...prev, [name]: newValue };
      // при зміні послуги скидаємо мову і терміновість, бо в нової послуги вони можуть бути інші
      if (name === 'serviceId') {
        next.language = '';
        next.urgent = false;
      }
      return next;
    });
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateBooking(form, today);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const booking = {
      id: generateId(),
      userEmail: user.email,
      serviceId: service.id,
      serviceTitle: service.title,
      language: form.language,
      direction: form.direction,
      amount: Number(form.amount),
      unit: service.unit,
      urgent: form.urgent,
      deadline: form.deadline,
      delivery: form.delivery,
      phone: form.phone.trim(),
      comment: form.comment.trim(),
      fileName: form.fileName,
      total,
      status: 'Нове',
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [booking, ...prev]);
    setCreatedBooking(booking);
  };

  if (createdBooking) {
    return (
      <div className="success-box">
        <h2>Замовлення №{createdBooking.id.toString().slice(-6)} прийнято</h2>
        <p>
          {createdBooking.serviceTitle}, сума до сплати: <strong>{formatPrice(createdBooking.total)}</strong>.
          Менеджер зателефонує вам протягом робочого дня для підтвердження.
        </p>
        <div className="intro__buttons">
          <Link to="/profile" className="btn">
            Мої замовлення
          </Link>
          <Link to="/services" className="btn btn--outline">
            До каталогу
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="booking">
      <form className="form booking__form" onSubmit={handleSubmit} noValidate>
        <FormField label="Послуга" htmlFor="serviceId" error={errors.serviceId}>
          <select id="serviceId" name="serviceId" value={form.serviceId} onChange={handleChange}>
            <option value="">— оберіть послугу —</option>
            {services.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </FormField>

        <div className="form__row">
          <FormField label="Мова" htmlFor="language" error={errors.language}>
            <select id="language" name="language" value={form.language} onChange={handleChange} disabled={!service}>
              <option value="">— оберіть мову —</option>
              {service?.languages.map((code) => (
                <option key={code} value={code}>
                  {getLanguageName(code)}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Напрямок" htmlFor="direction">
            <select id="direction" name="direction" value={form.direction} onChange={handleChange}>
              <option value="from-uk">З української</option>
              <option value="to-uk">На українську</option>
            </select>
          </FormField>
        </div>

        <div className="form__row">
          <FormField
            label={`Кількість${service ? ` (${service.unit})` : ''}`}
            htmlFor="amount"
            error={errors.amount}
          >
            <input id="amount" name="amount" type="number" min="1" value={form.amount} onChange={handleChange} />
          </FormField>

          <FormField label="Бажана дата готовності" htmlFor="deadline" error={errors.deadline}>
            <input id="deadline" name="deadline" type="date" min={today} value={form.deadline} onChange={handleChange} />
          </FormField>
        </div>

        <label className={`checkbox ${service && !service.urgent ? 'checkbox--disabled' : ''}`}>
          <input
            type="checkbox"
            name="urgent"
            checked={form.urgent}
            onChange={handleChange}
            disabled={!service?.urgent}
          />
          Терміново (×{URGENT_COEFFICIENT} до вартості)
          {service && !service.urgent && <small> — недоступно для цієї послуги</small>}
        </label>

        <fieldset className="form__fieldset">
          <legend>Отримання перекладу</legend>
          {DELIVERY_OPTIONS.map((option) => (
            <label key={option.value} className="radio">
              <input
                type="radio"
                name="delivery"
                value={option.value}
                checked={form.delivery === option.value}
                onChange={handleChange}
              />
              {option.label}
            </label>
          ))}
        </fieldset>

        <FormField label="Телефон" htmlFor="phone" error={errors.phone}>
          <input id="phone" name="phone" type="tel" placeholder="+380" value={form.phone} onChange={handleChange} />
        </FormField>

        <FormField label="Файл документа" htmlFor="file" hint="PDF, JPG або DOCX. Можна надіслати пізніше на email.">
          <input id="file" name="fileName" type="file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onChange={handleChange} />
        </FormField>

        <FormField label="Коментар" htmlFor="comment">
          <textarea
            id="comment"
            name="comment"
            rows="3"
            placeholder="Наприклад, як пишеться ваше прізвище в закордонному паспорті"
            value={form.comment}
            onChange={handleChange}
          />
        </FormField>

        <button type="submit" className="btn btn--accent">
          Підтвердити замовлення
        </button>
      </form>

      <aside className="order-box booking__summary">
        <h3>Ваше замовлення</h3>
        {service ? (
          <>
            <p>{service.title}</p>
            <dl className="order-box__info">
              <dt>Ціна</dt>
              <dd>
                {formatPrice(service.price)} / {service.unit}
              </dd>
              <dt>Кількість</dt>
              <dd>{form.amount || 0}</dd>
              <dt>Терміново</dt>
              <dd>{form.urgent ? 'так' : 'ні'}</dd>
            </dl>
            <div className="order-box__price">{formatPrice(total)}</div>
            <small className="muted">Остаточну вартість підтвердить менеджер.</small>
          </>
        ) : (
          <p className="muted">Оберіть послугу, щоб побачити вартість.</p>
        )}
      </aside>
    </div>
  );
}

function BookingPage() {
  const { search } = useLocation();
  return (
    <div>
      <h1>Замовлення перекладу онлайн</h1>
      <BookingForm key={search} />
    </div>
  );
}

export default BookingPage;
