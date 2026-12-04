import { useEffect, useState } from 'react';

function load(key, normalize) {
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    return Array.isArray(stored) ? stored.map((item) => normalize(item)) : [];
  } catch {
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
