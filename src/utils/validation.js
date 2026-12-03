// перевірка, чи правильно користувач заповнив поля, перш ніж зберігати дані
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s()-]{10,18}$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidPhone(phone) {
  return PHONE_REGEX.test(phone.trim());
}

// Повертає об'єкт помилок { назваПоля: 'текст' }. Порожній об'єкт = форма заповнена правильно
export function validateBooking(form, today) {
  const errors = {};

  if (!form.serviceId) errors.serviceId = 'Оберіть послугу';
  if (!form.language) errors.language = 'Оберіть мову';
  if (!form.amount || Number(form.amount) < 1) errors.amount = 'Вкажіть кількість (мінімум 1)';
  if (Number(form.amount) > 500) errors.amount = 'Для великих обсягів зв’яжіться з менеджером';
  if (!form.deadline) errors.deadline = 'Оберіть дату';
  else if (form.deadline < today) errors.deadline = 'Дата не може бути в минулому';
  if (!isValidPhone(form.phone)) errors.phone = 'Введіть телефон у форматі +380 XX XXX XX XX';

  return errors;
}

export function validateRegister({ name, email, password, confirm }) {
  const errors = {};

  if (name.trim().length < 2) errors.name = 'Ім’я має містити щонайменше 2 символи';
  if (!isValidEmail(email)) errors.email = 'Некоректний email';
  if (password.length < 6) errors.password = 'Пароль має містити щонайменше 6 символів';
  if (password !== confirm) errors.confirm = 'Паролі не збігаються';

  return errors;
}
