// Особистий кабінет: дані користувача і таблиця замовлень зі статусами й кнопкою «Скасувати». Неавторизованого перекидає на вхід
import { Link, Navigate } from 'react-router-dom';
import { STORAGE_KEYS } from '../constants';
import { useAuth } from '../hooks/useAuth';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatDate, formatPrice, getLanguageName } from '../utils/format';
import Avatar from '../components/common/Avatar';

function ProfilePage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useLocalStorage(STORAGE_KEYS.bookings, []);

  if (!user) return <Navigate to="/login" replace />;

  const myBookings = bookings.filter((booking) => booking.userEmail === user.email);

  const cancelBooking = (id) => {
    if (!window.confirm('Скасувати це замовлення?')) return;
    setBookings((prev) => prev.map((item) => (item.id === id ? { ...item, status: 'Скасовано' } : item)));
  };

  return (
    <div className="profile">
      <div className="profile__card">
        <Avatar name={user.name} src={user.avatar} size="large" />
        <div>
          <h1>{user.name}</h1>
          <p className="muted">
            {user.email} · вхід через {user.provider === 'google' ? 'Google' : 'email'}
          </p>
        </div>
      </div>

      <div className="section__head">
        <h2>Мої замовлення</h2>
        <Link to="/booking" className="btn btn--small">
          Нове замовлення
        </Link>
      </div>

      {myBookings.length === 0 ? (
        <p className="empty">
          Замовлень поки немає. <Link to="/services">Перейти до каталогу</Link>
        </p>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>№</th>
                <th>Послуга</th>
                <th>Мова</th>
                <th>Кількість</th>
                <th>Дата готовності</th>
                <th>Сума</th>
                <th>Статус</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {myBookings.map((booking) => (
                <tr key={booking.id}>
                  <td data-label="№">{booking.id.toString().slice(-6)}</td>
                  <td data-label="Послуга">
                    <Link to={`/services/${booking.serviceId}`}>{booking.serviceTitle}</Link>
                    {booking.urgent && <span className="badge">терміново</span>}
                  </td>
                  <td data-label="Мова">
                    {booking.direction === 'to-uk' ? `${getLanguageName(booking.language)} → укр.` : `укр. → ${getLanguageName(booking.language)}`}
                  </td>
                  <td data-label="Кількість">
                    {booking.amount} ({booking.unit})
                  </td>
                  <td data-label="Дата">{formatDate(booking.deadline)}</td>
                  <td data-label="Сума">{formatPrice(booking.total)}</td>
                  <td data-label="Статус">
                    <span className={`status ${booking.status === 'Скасовано' ? 'status--canceled' : ''}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    {booking.status !== 'Скасовано' && (
                      <button type="button" className="btn btn--link" onClick={() => cancelBooking(booking.id)}>
                        Скасувати
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
