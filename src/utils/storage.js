// Обгортка над localStorage: якщо сховище недоступне (приватний режим)
// або там зіпсований JSON — програма не падає, а повертає значення за замовчуванням.

export function readStorage(key, defaultValue) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? defaultValue : JSON.parse(raw);
  } catch (error) {
    console.error(`Не вдалося прочитати "${key}" з localStorage`, error);
    return defaultValue;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Не вдалося зберегти "${key}" в localStorage`, error);
    return false;
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Не вдалося видалити "${key}" з localStorage`, error);
  }
}
