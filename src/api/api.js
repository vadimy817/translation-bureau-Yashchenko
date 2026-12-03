// сайт завантажує дані, сторінки отримують послуги, відгуки, команду тощо тільки через цей файл
// Дані лежать у public/data/*.json.
// Відповіді кешуються, щоб при переході між сторінками не завантажувати файли повторно.
const cache = new Map();

export async function fetchJson(fileName, signal) {
  if (cache.has(fileName)) {
    return cache.get(fileName);
  }

  const url = `${import.meta.env.BASE_URL}data/${fileName}`;
  let response;

  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Немає з’єднання з сервером. Перевірте інтернет і спробуйте ще раз.');
  }

  if (!response.ok) {
    throw new Error(`Не вдалося завантажити дані (помилка ${response.status}).`);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Отримано некоректні дані з сервера.');
  }

  cache.set(fileName, data);
  return data;
}

export const api = {
  getServices: (signal) => fetchJson('services.json', signal),
  getReviews: (signal) => fetchJson('reviews.json', signal),
  getTeam: (signal) => fetchJson('team.json', signal),
  getGallery: (signal) => fetchJson('gallery.json', signal),
  getSidebarMenu: (signal) => fetchJson('sidebar.json', signal),
};
