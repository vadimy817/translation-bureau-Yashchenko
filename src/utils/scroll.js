// Прокручується не вся сторінка, а тільки блок контенту (#content)
export function scrollContentToTop(smooth = false) {
  const content = document.getElementById('content');
  if (content) {
    content.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  }
}
