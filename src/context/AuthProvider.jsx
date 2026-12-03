// зберігає поточного користувача, містить функції реєстрації, входу та виходу
import { useState } from 'react';
import { AuthContext } from './AuthContext';
import { STORAGE_KEYS } from '../constants';
import { readStorage, writeStorage, removeStorage } from '../utils/storage';

// Бекенду немає, тому користувачі зберігаються в localStorage браузера.

function toPublicUser(user) {
  return { name: user.name, email: user.email, avatar: user.avatar || null, provider: user.provider };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.currentUser, null));

  const saveCurrentUser = (data) => {
    const publicUser = toPublicUser(data);
    setUser(publicUser);
    writeStorage(STORAGE_KEYS.currentUser, publicUser);
  };

  const register = ({ name, email, password }) => {
    const users = readStorage(STORAGE_KEYS.users, []);
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((item) => item.email === normalizedEmail)) {
      throw new Error('Користувач з таким email уже зареєстрований.');
    }

    const newUser = { name: name.trim(), email: normalizedEmail, password, provider: 'email' };
    writeStorage(STORAGE_KEYS.users, [...users, newUser]);
    saveCurrentUser(newUser);
  };

  const login = ({ email, password }) => {
    const users = readStorage(STORAGE_KEYS.users, []);
    const found = users.find((item) => item.email === email.trim().toLowerCase());

    if (!found || found.password !== password) {
      throw new Error('Невірний email або пароль.');
    }
    saveCurrentUser(found);
  };

  // профіль приходить з Google (ім'я, email, фото)
  const loginWithGoogle = (profile) => {
    saveCurrentUser({ ...profile, provider: 'google' });
  };

  const logout = () => {
    setUser(null);
    removeStorage(STORAGE_KEYS.currentUser);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
