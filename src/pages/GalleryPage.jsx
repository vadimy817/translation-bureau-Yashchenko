// Галерея 300×300 з gallery.json. Клік відкриває Lightbox з переходом стрілками
import { useCallback, useState } from 'react';
import { api } from '../api/api';
import { useFetch } from '../hooks/useFetch';
import SafeImage from '../components/common/SafeImage';
import Lightbox from '../components/common/Lightbox';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';

function GalleryPage() {
  const { data: images, loading, error } = useFetch(api.getGallery);
  const [activeIndex, setActiveIndex] = useState(null);

  const count = images?.length || 0;
  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => setActiveIndex((i) => (i - 1 + count) % count), [count]);
  const showNext = useCallback(() => setActiveIndex((i) => (i + 1) % count), [count]);

  return (
    <div>
      <h1>Галерея</h1>
      <p className="page-lead">
        Наш офіс, робочі моменти та заходи, на яких працювали наші перекладачі. Натисніть на фото, щоб відкрити
        його в повному розмірі.
      </p>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      <div className="gallery">
        {images?.map((image, index) => (
          <button key={image.id} type="button" className="gallery__item" onClick={() => setActiveIndex(index)}>
            {/* оригінали різного розміру, а в сітці всі 300×300 — через object-fit: cover */}
            <SafeImage src={image.src} alt={image.title} className="gallery__image" width="300" height="300" />
            <span className="gallery__title">{image.title}</span>
          </button>
        ))}
      </div>

      {activeIndex !== null && images && (
        <Lightbox image={images[activeIndex]} onClose={closeLightbox} onPrev={showPrev} onNext={showNext} />
      )}
    </div>
  );
}

export default GalleryPage;
