// Реєстрація: ім'я, email, пароль, повтор пароля, перевірка полів, кнопка Google
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { validateRegister } from '../utils/validation';
import FormField from '../components/common/FormField';
import GoogleLoginButton from '../components/common/GoogleLoginButton';

function RegisterPage() {
  const { user, register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  if (user) return <Navigate to="/profile" replace />;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: undefined });
    setSubmitError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateRegister(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      register(form);
      navigate('/profile');
    } catch (err) {
      setSubmitError(err.message);
    }
  };

  const handleGoogle = (profile) => {
    loginWithGoogle(profile);
    navigate('/profile');
  };

  return (
    <div className="auth">
      <form className="form auth__form" onSubmit={handleSubmit} noValidate>
        <h1>Реєстрація</h1>
        <FormField label="Ім’я та прізвище" htmlFor="reg-name" error={errors.name}>
          <input id="reg-name" name="name" autoComplete="name" value={form.name} onChange={handleChange} />
        </FormField>
        <FormField label="Email" htmlFor="reg-email" error={errors.email}>
          <input id="reg-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} />
        </FormField>
        <FormField label="Пароль" htmlFor="reg-password" error={errors.password} hint="Мінімум 6 символів">
          <input
            id="reg-password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
          />
        </FormField>
        <FormField label="Повторіть пароль" htmlFor="reg-confirm" error={errors.confirm}>
          <input
            id="reg-confirm"
            name="confirm"
            type="password"
            autoComplete="new-password"
            value={form.confirm}
            onChange={handleChange}
          />
        </FormField>
        {submitError && <p className="form__error">{submitError}</p>}
        <button type="submit" className="btn btn--block">
          Зареєструватися
        </button>

        <GoogleLoginButton onSuccess={handleGoogle} />

        <p className="auth__switch">
          Вже є акаунт? <Link to="/login">Увійти</Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
