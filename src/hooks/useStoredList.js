import { useEffect, useState } from 'react';

// Unreadable data is copied aside first, because the hook saves over `key` on mount.
function load(key, normalize) {
  const raw = localStorage.getItem(key);
  if (raw === null) return [];
  try {
    return JSON.parse(raw).map((item) => normalize(item));
  } catch {
    localStorage.setItem(`${key}.backup.${Date.now()}`, raw);
    return [];
  }
}

export default function useStoredList(key, normalize = (item) => item) {
  const [items, setItems] = useState(() => load(key, normalize));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(items));
  }, [key, items]);

  return [items, setItems];
}
