// Кружечок з фото (від Google) або з ініціалами. Три розміри
import { getInitials } from '../../utils/format';

function Avatar({ name, src, size = 'medium' }) {
  return (
    <span className={`avatar avatar--${size}`}>
      {src ? <img src={src} alt={name} referrerPolicy="no-referrer" /> : getInitials(name)}
    </span>
  );
}

export default Avatar;
