import { useState } from 'react';

const PLACEHOLDER = `${import.meta.env.BASE_URL}images/placeholder.svg`;

// Звичайний <img>, але якщо картинка не завантажилась — підставляємо заглушку
function SafeImage({ src, alt, className, ...rest }) {
  const [hasError, setHasError] = useState(false);

  return (
    <img
      src={hasError ? PLACEHOLDER : src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setHasError(true)}
      {...rest}
    />
  );
}

export default SafeImage;
