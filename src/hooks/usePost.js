import { useState } from 'react';
import { addDoc, collection, doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function usePost() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Якщо передати docId, документ отримає саме цей id, інакше Firebase створить його сам
  async function post(collectionName, data, docId) {
    setLoading(true);
    setError('');

    try {
      if (docId) {
        await setDoc(doc(db, collectionName, docId), data);
        return { id: docId, ...data };
      }

      const ref = await addDoc(collection(db, collectionName), data);
      return { id: ref.id, ...data };
    } catch (err) {
      setError('Не вдалося зберегти дані у Firebase');
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return { post, loading, error };
}
