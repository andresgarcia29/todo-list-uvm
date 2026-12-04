import { useEffect, useState } from 'react';
import IconButton from '../atoms/IconButton.jsx';

const STORAGE_KEY = 'todo.theme';

export default function ThemeToggle() {
  const [chosen, setChosen] = useState(() => localStorage.getItem(STORAGE_KEY));
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const dark = chosen ? chosen === 'dark' : prefersDark;

  useEffect(() => {
    if (!chosen) return;
    document.documentElement.style.colorScheme = chosen;
    localStorage.setItem(STORAGE_KEY, chosen);
  }, [chosen]);

  return (
    <IconButton
      icon={dark ? 'light_mode' : 'dark_mode'}
      label={dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      onClick={() => setChosen(dark ? 'light' : 'dark')}
    />
  );
}
