// Фото на весь екран поверх сайту: стрілки, закриття, керування клавішами Esc/←/→, 
// підпис з реальним розміром фото
import { useEffect } from 'react';
import SafeImage from './SafeImage';

function Lightbox({ image, onClose, onPrev, onNext }) {
  // керування з клавіатури: Esc, стрілки
  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={image.title}>
      <div className="lightbox__body" onClick={(event) => event.stopPropagation()}>
        <SafeImage src={image.src} alt={image.title} className="lightbox__image" />
        <p className="lightbox__caption">
          {image.title} <span>({image.width}×{image.height} px)</span>
        </p>
      </div>

      <button type="button" className="lightbox__btn lightbox__btn--close" onClick={onClose} aria-label="Закрити">
        ×
      </button>
      <button
        type="button"
        className="lightbox__btn lightbox__btn--prev"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
        aria-label="Попереднє фото"
      >
        ‹
      </button>
      <button
        type="button"
        className="lightbox__btn lightbox__btn--next"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        aria-label="Наступне фото"
      >
        ›
      </button>
    </div>
  );
}

export default Lightbox;
