export const storageService = {
  get(key, defaultValue = null) {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Storage Okuma Hatası (${key}):`, error);
      return defaultValue;
    }
  },
  
  set(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Storage Yazma Hatası (${key}):`, error);
    }
  },
  
  remove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`Storage Silme Hatası (${key}):`, error);
    }
  }
};
