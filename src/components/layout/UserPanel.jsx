// Права частина шапки: кнопка «Увійти» або аватар, ім'я і «Вийти», якщо користувач увійшов
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Avatar from '../common/Avatar';

function UserPanel() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <Link to="/login" className="user-panel__login">
        Увійти
      </Link>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="user-panel">
      <Link to="/profile" className="user-panel__profile" title="Особистий кабінет">
        <Avatar name={user.name} src={user.avatar} size="small" />
        <span className="user-panel__name">{user.name}</span>
      </Link>
      <button type="button" className="user-panel__logout" onClick={handleLogout}>
        Вийти
      </button>
    </div>
  );
}

export default UserPanel;
