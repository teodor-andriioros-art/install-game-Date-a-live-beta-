import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

// path виглядає так: "колекція/документ", наприклад "game/main"
export default function useFetch(path) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    const [collectionName, docId] = path.split('/');

    getDoc(doc(db, collectionName, docId))
      .then((snapshot) => {
        if (cancelled) {
          return;
        }
        if (snapshot.exists()) {
          setData(snapshot.data());
        } else {
          setError('Дані не знайдено в базі');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Не вдалося завантажити дані з Firebase');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [path]);

  return { data, loading, error };
}
