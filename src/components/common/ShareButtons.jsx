// Кнопки «Поділитися» у Facebook, Telegram, X, LinkedIn і «Копіювати посилання»
import { useState } from 'react';

function ShareButtons({ title = 'Бюро перекладів «Лінгва Плюс»' }) {
  const [copied, setCopied] = useState(false);
  const url = window.location.href;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    { name: 'Facebook', className: 'share__link--fb', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: 'Telegram', className: 'share__link--tg', href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` },
    { name: 'X', className: 'share__link--x', href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}` },
    { name: 'LinkedIn', className: 'share__link--in', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // наприклад, якщо сайт відкрито не через https
      window.prompt('Скопіюйте посилання:', url);
    }
  };

  return (
    <div className="share">
      <span className="share__label">Поділитися:</span>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`share__link ${link.className}`}
        >
          {link.name}
        </a>
      ))}
      <button type="button" className="share__link share__link--copy" onClick={copyLink}>
        {copied ? 'Скопійовано' : 'Копіювати'}
      </button>
    </div>
  );
}

export default ShareButtons;
