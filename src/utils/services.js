// Чисті функції для фільтрації та сортування каталогу послуг

export function filterServices(services, { query, category, language, maxPrice, onlyUrgent }) {
  const search = query.trim().toLowerCase();

  return services.filter((service) => {
    if (category && service.category !== category) return false;
    if (language && !service.languages.includes(language)) return false;
    if (maxPrice && service.price > Number(maxPrice)) return false;
    if (onlyUrgent && !service.urgent) return false;
    if (search) {
      const text = `${service.title} ${service.description}`.toLowerCase();
      if (!text.includes(search)) return false;
    }
    return true;
  });
}

export function sortServices(services, sortBy) {
  // копія масиву, щоб не змінювати оригінальні дані
  const sorted = [...services];

  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'title':
      return sorted.sort((a, b) => a.title.localeCompare(b.title, 'uk'));
    case 'popular':
    default:
      return sorted.sort((a, b) => b.popularity - a.popularity);
  }
}

export function calculatePrice(service, amount, isUrgent, urgentCoefficient) {
  if (!service || amount <= 0) return 0;
  const base = service.price * amount;
  return Math.round(isUrgent ? base * urgentCoefficient : base);
}

export function getAverageRating(reviews) {
  if (!reviews.length) return 0;
  const sum = reviews.reduce((total, review) => total + review.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}
