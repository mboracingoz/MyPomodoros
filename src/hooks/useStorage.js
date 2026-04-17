import { useState, useCallback } from 'react';
import { storageService } from '../services/storageService';

export function useStorage(key, initialValue) {
  // State'i storage verisi ile başlat. İlk çalışmada okunur.
  const [storedValue, setStoredValue] = useState(() => {
    return storageService.get(key, initialValue);
  });

  // State güncellenirken eşzamanlı olarak LocalStorage a da yazar
  const setValue = useCallback((value) => {
    try {
      // React "functional update" formatı desteği (örn: prev => prev + 1)
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      storageService.set(key, valueToStore);
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}
