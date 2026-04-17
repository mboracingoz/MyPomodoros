export const notificationService = {
  hasPermission: false,

  async requestPermission() {
    if (!('Notification' in window)) return false;
    
    // Zaten yetki varsa es geç
    if (Notification.permission === 'granted') {
      this.hasPermission = true;
      return true;
    }

    try {
      const permission = await Notification.requestPermission();
      this.hasPermission = permission === 'granted';
      return this.hasPermission;
    } catch (err) {
      console.error('Bildirim izni alınırken hata oluştu:', err);
      return false;
    }
  },

  send(title, body) {
    if (!this.hasPermission || !('Notification' in window)) return;

    try {
      new Notification(title, {
        body,
        icon: '/vite.svg', // İleride gerçek pomodoro faviconuna bağlanacak
        badge: '/vite.svg',
        vibrate: [200, 100, 200]
      });
    } catch (err) {
      console.error('Bildirim gönderilemedi:', err);
    }
  }
};
