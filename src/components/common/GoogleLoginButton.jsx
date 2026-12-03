// Підключає скрипт Google, малює кнопку входу, розбирає отриманий токен (ім'я, email, фото). 
// Без ключа в .env не показується
import { useEffect, useRef, useState } from 'react';

// Client ID створюється в Google Cloud Console і задається у файлі .env
const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const SCRIPT_SRC = 'https://accounts.google.com/gsi/client';

function loadGoogleScript() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Не вдалося підключити вхід через Google.'));
    document.head.appendChild(script);
  });
}

// Google повертає JWT-токен, у середині якого ім'я, email і фото користувача
function parseJwt(token) {
  const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function GoogleLoginButton({ onSuccess }) {
  const buttonRef = useRef(null);
  const onSuccessRef = useRef(onSuccess);
  const [error, setError] = useState('');

  useEffect(() => {
    onSuccessRef.current = onSuccess;
  }, [onSuccess]);

  useEffect(() => {
    if (!CLIENT_ID) return undefined;
    let cancelled = false;

    loadGoogleScript()
      .then(() => {
        if (cancelled) return;
        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: (response) => {
            try {
              const payload = parseJwt(response.credential);
              onSuccessRef.current({ name: payload.name, email: payload.email, avatar: payload.picture });
            } catch {
              setError('Не вдалося отримати дані з Google.');
            }
          },
        });
        window.google.accounts.id.renderButton(buttonRef.current, {
          theme: 'outline',
          size: 'large',
          text: 'continue_with',
          locale: 'uk',
        });
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // якщо ключ не налаштований — просто не показуємо кнопку
  if (!CLIENT_ID) return null;

  return (
    <div className="social-login">
      <div className="social-login__divider">або</div>
      <div ref={buttonRef} />
      {error && <p className="form__error">{error}</p>}
    </div>
  );
}

export default GoogleLoginButton;
