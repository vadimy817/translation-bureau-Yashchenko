// Вхід через email і пароль або через Google. Якщо вже увійшов, перекидає в кабінет
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import FormField from '../components/common/FormField';
import GoogleLoginButton from '../components/common/GoogleLoginButton';

function LoginPage() {
  const { user, login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  if (user) return <Navigate to="/profile" replace />;

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.email || !form.password) {
      setError('Заповніть email і пароль.');
      return;
    }
    try {
      login(form);
      navigate('/profile');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogle = (profile) => {
    loginWithGoogle(profile);
    navigate('/profile');
  };

  return (
    <div className="auth">
      <form className="form auth__form" onSubmit={handleSubmit} noValidate>
        <h1>Вхід</h1>
        <FormField label="Email" htmlFor="login-email">
          <input id="login-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} />
        </FormField>
        <FormField label="Пароль" htmlFor="login-password">
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
          />
        </FormField>
        {error && <p className="form__error">{error}</p>}
        <button type="submit" className="btn btn--block">
          Увійти
        </button>

        <GoogleLoginButton onSuccess={handleGoogle} />

        <p className="auth__switch">
          Немає акаунта? <Link to="/register">Зареєструватися</Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
